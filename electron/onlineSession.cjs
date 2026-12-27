const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const https = require('https');
const { getMachineId } = require('./license.cjs');

let electronSafeStorage = null;
try {
  const electron = require('electron');
  if (electron && electron.safeStorage) {
    electronSafeStorage = electron.safeStorage;
  }
} catch {
  // Running in standalone Node test mode
}

function protectSecret(plain) {
  if (!plain) return '';
  try {
    if (electronSafeStorage && electronSafeStorage.isEncryptionAvailable()) {
      return 'enc:' + electronSafeStorage.encryptString(String(plain)).toString('base64');
    }
  } catch {
    // fallback
  }
  return String(plain);
}

function unprotectSecret(stored) {
  if (!stored) return '';
  const s = String(stored);
  if (s.startsWith('enc:')) {
    try {
      if (electronSafeStorage && electronSafeStorage.isEncryptionAvailable()) {
        return electronSafeStorage.decryptString(Buffer.from(s.slice(4), 'base64'));
      }
    } catch {
      return '';
    }
  }
  return s;
}

const DEFAULT_BACKEND_URL = (process.env.CA1_BACKEND_URL || 'https://www.roboticaacademy.com').replace(/\/+$/, '');

function requestJson(urlStr, method = 'GET', bodyObj = null, headers = {}, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(urlStr);
    } catch (err) {
      reject(new Error(`Invalid backend URL: ${urlStr}`));
      return;
    }
    const isHttps = parsed.protocol === 'https:';
    const mod = isHttps ? https : http;
    const payload = bodyObj ? JSON.stringify(bodyObj) : null;
    const reqHeaders = {
      Accept: 'application/json',
      ...headers,
    };
    if (payload) {
      reqHeaders['Content-Type'] = 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = mod.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (isHttps ? 443 : 80),
        path: parsed.pathname + parsed.search,
        method,
        headers: reqHeaders,
        timeout: timeoutMs,
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode || 0, data: JSON.parse(raw || '{}') });
          } catch {
            resolve({ status: res.statusCode || 0, data: { ok: false, error: 'Invalid server response' } });
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Connection to server timed out.'));
    });
    req.on('error', (err) => reject(err));
    if (payload) req.write(payload);
    req.end();
  });
}

class OnlineSessionManager {
  constructor(dataDir, appVersion, onStateChange) {
    this.dataDir = dataDir;
    this.appVersion = appVersion || '1.2.0';
    this.onStateChange = onStateChange;
    this.authFile = path.join(dataDir, 'online-auth.json');
    this.deviceId = getMachineId();
    this.deviceName = os.hostname() || 'Student-PC';

    this.serverUrl = DEFAULT_BACKEND_URL;
    this.clientToken = '';
    this.deviceSecret = '';
    this.student = null;
    this.license = null;

    this.connectionStatus = 'reconnecting'; // 'connected' | 'reconnecting' | 'disconnected'
    this.connectionError = null;
    this.authorized = false;
    this.authErrorCode = null;
    this.authErrorMessage = null;

    this.sessionActive = false;
    this.sessionStatus = 'none'; // 'none' | 'active' | 'expired' | 'terminated' | 'ended'
    this.session = null;
    this.settings = {
      session_duration_minutes: 10,
      heartbeat_interval_seconds: 30,
      offline_threshold_seconds: 90,
    };

    // Monotonic timer anchor (immune to local Windows clock manipulation)
    this.anchorRemainingSec = 0;
    this.anchorHrNs = 0n;

    this.tickTimer = null;
    this.heartbeatTimer = null;
    this.reconnectTimer = null;

    this.loadSavedAuth();
  }

  loadSavedAuth() {
    try {
      if (!fs.existsSync(this.authFile)) return;
      const saved = JSON.parse(fs.readFileSync(this.authFile, 'utf-8'));
      if (saved.serverUrl && !process.env.CA1_BACKEND_URL) {
        this.serverUrl = String(saved.serverUrl).replace(/\/+$/, '');
      }
      if (saved.clientToken) this.clientToken = unprotectSecret(saved.clientToken);
      if (saved.deviceSecret) this.deviceSecret = unprotectSecret(saved.deviceSecret);
      if (saved.student) this.student = saved.student;
      if (saved.license) this.license = saved.license;
    } catch {
      // ignore corrupt file
    }
  }

  saveAuth() {
    try {
      fs.mkdirSync(this.dataDir, { recursive: true });
      fs.writeFileSync(
        this.authFile,
        JSON.stringify(
          {
            serverUrl: this.serverUrl,
            clientToken: protectSecret(this.clientToken),
            deviceSecret: protectSecret(this.deviceSecret),
            student: this.student,
            license: this.license,
            deviceId: this.deviceId,
            deviceName: this.deviceName,
          },
          null,
          2
        ),
        'utf-8'
      );
    } catch {
      // ignore
    }
  }

  clearAuth() {
    this.clientToken = '';
    this.deviceSecret = '';
    this.authorized = false;
    this.student = null;
    this.license = null;
    this.sessionActive = false;
    this.session = null;
    this.anchorRemainingSec = 0;
    this.stopLoops();
    if (fs.existsSync(this.authFile)) {
      try {
        fs.unlinkSync(this.authFile);
      } catch {
        // ignore
      }
    }
    this.emit();
  }

  setServerUrl(url) {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (clean.startsWith('https://') || clean.startsWith('http://localhost') || clean.startsWith('http://127.0.0.1')) {
      this.serverUrl = clean;
      this.saveAuth();
      this.emit();
      return { ok: true, serverUrl: this.serverUrl };
    }
    return { ok: false, error: 'Backend URL must use HTTPS (or localhost for local testing).' };
  }

  getRemainingSeconds() {
    if (!this.sessionActive || this.anchorRemainingSec <= 0 || this.anchorHrNs === 0n) return 0;
    const elapsedSec = Number(process.hrtime.bigint() - this.anchorHrNs) / 1e9;
    return Math.max(0, Math.ceil(this.anchorRemainingSec - elapsedSec));
  }

  setServerRemainingAnchor(remainingSeconds) {
    this.anchorRemainingSec = Math.max(0, Number(remainingSeconds) || 0);
    this.anchorHrNs = process.hrtime.bigint();
  }

  getSnapshot() {
    return {
      serverUrl: this.serverUrl,
      deviceId: this.deviceId,
      deviceName: this.deviceName,
      appVersion: this.appVersion,
      connectionStatus: this.connectionStatus,
      connectionError: this.connectionError,
      authorized: this.authorized,
      authErrorCode: this.authErrorCode,
      authErrorMessage: this.authErrorMessage,
      student: this.student,
      license: this.license,
      sessionActive: this.sessionActive,
      sessionStatus: this.sessionStatus,
      session: this.session,
      remainingSeconds: this.getRemainingSeconds(),
      settings: this.settings,
    };
  }

  emit() {
    if (this.onStateChange) {
      this.onStateChange(this.getSnapshot());
    }
  }

  async checkHealth() {
    try {
      const res = await requestJson(`${this.serverUrl}/api/ca1-monitor?action=health`, 'GET');
      if (res.status === 200 && res.data?.ok && res.data?.service === 'coding-adventure-1-backend') {
        this.connectionStatus = 'connected';
        this.connectionError = null;
        this.emit();
        return { ok: true, serverTime: res.data.serverTime };
      }
      this.connectionStatus = 'disconnected';
      this.connectionError = res.data?.error || 'Could not verify Coding Adventure 1 backend server.';
      this.emit();
      return { ok: false, error: this.connectionError };
    } catch (err) {
      this.connectionStatus = 'disconnected';
      this.connectionError = 'No internet connection or Coding Adventure 1 server is unreachable.';
      this.emit();
      return { ok: false, error: this.connectionError };
    }
  }

  async activateLicense(licenseKey) {
    const health = await this.checkHealth();
    if (!health.ok) {
      return { ok: false, error: health.error };
    }
    try {
      const res = await requestJson(`${this.serverUrl}/api/ca1-monitor`, 'POST', {
        action: 'validate_license',
        licenseKey,
        deviceId: this.deviceId,
        deviceName: this.deviceName,
        deviceSecret: this.deviceSecret || undefined,
        appVersion: this.appVersion,
      });
      if (res.status === 200 && res.data?.ok && res.data?.authorized) {
        this.clientToken = res.data.clientToken;
        if (res.data.deviceSecret) this.deviceSecret = res.data.deviceSecret;
        this.student = res.data.student;
        this.license = res.data.license;
        this.authorized = true;
        this.authErrorCode = null;
        this.authErrorMessage = null;
        this.connectionStatus = 'connected';
        this.connectionError = null;
        if (res.data.settings) this.settings = res.data.settings;
        this.sessionActive = Boolean(res.data.sessionActive);
        this.sessionStatus = res.data.sessionActive ? 'active' : 'none';
        this.session = res.data.session || null;
        this.setServerRemainingAnchor(res.data.remainingSeconds || 0);
        this.saveAuth();
        this.startLoops();
        this.emit();
        return { ok: true, snapshot: this.getSnapshot() };
      }
      this.authorized = false;
      this.authErrorCode = res.data?.code || 'INVALID_LICENSE';
      this.authErrorMessage = res.data?.error || 'License validation failed.';
      this.emit();
      return { ok: false, code: this.authErrorCode, error: this.authErrorMessage };
    } catch (err) {
      this.connectionStatus = 'disconnected';
      this.connectionError = 'Lost connection to server during license verification.';
      this.emit();
      return { ok: false, error: this.connectionError };
    }
  }

  async startSession() {
    if (!this.clientToken) {
      return { ok: false, error: 'Please activate a valid license first.' };
    }
    try {
      const res = await requestJson(
        `${this.serverUrl}/api/ca1-monitor`,
        'POST',
        { action: 'start_session', appVersion: this.appVersion },
        { 'x-ca1-client-token': this.clientToken }
      );
      if (res.status === 200 && res.data?.ok && res.data?.sessionActive) {
        this.connectionStatus = 'connected';
        this.connectionError = null;
        this.authorized = true;
        this.authErrorCode = null;
        this.authErrorMessage = null;
        this.sessionActive = true;
        this.sessionStatus = 'active';
        this.session = res.data.session;
        if (res.data.settings) this.settings = res.data.settings;
        this.setServerRemainingAnchor(res.data.remainingSeconds);
        this.startLoops();
        this.emit();
        return { ok: true, snapshot: this.getSnapshot() };
      }
      if (res.status === 401 || res.status === 403) {
        this.authorized = false;
        this.sessionActive = false;
        this.authErrorCode = res.data?.code || 'LICENSE_REVOKED';
        this.authErrorMessage = res.data?.error || 'License is no longer active.';
        this.emit();
        return { ok: false, code: this.authErrorCode, error: this.authErrorMessage };
      }
      return { ok: false, error: res.data?.error || 'Could not start session.' };
    } catch {
      this.connectionStatus = 'disconnected';
      this.connectionError = 'Cannot reach server to start session.';
      this.scheduleReconnect();
      this.emit();
      return { ok: false, error: this.connectionError };
    }
  }

  async sendHeartbeat() {
    if (!this.clientToken) {
      await this.checkHealth();
      return;
    }
    try {
      const res = await requestJson(
        `${this.serverUrl}/api/ca1-monitor`,
        'POST',
        { action: 'heartbeat', appVersion: this.appVersion },
        { 'x-ca1-client-token': this.clientToken }
      );
      if (res.status === 200 && res.data?.ok) {
        this.connectionStatus = 'connected';
        this.connectionError = null;
        this.authorized = true;
        this.authErrorCode = null;
        this.authErrorMessage = null;
        if (res.data.clientToken) {
          this.clientToken = res.data.clientToken;
          this.saveAuth();
        }
        if (res.data.settings) this.settings = res.data.settings;
        this.sessionActive = Boolean(res.data.sessionActive);
        this.sessionStatus = res.data.sessionStatus || (this.sessionActive ? 'active' : 'none');
        this.session = res.data.session || null;
        this.setServerRemainingAnchor(res.data.remainingSeconds || 0);
        this.clearReconnect();
        this.emit();
        return { ok: true };
      }
      if (res.status === 401 || res.status === 403) {
        this.connectionStatus = 'connected';
        this.authorized = false;
        this.sessionActive = false;
        this.sessionStatus = 'terminated';
        this.authErrorCode = res.data?.code || 'LICENSE_REVOKED';
        this.authErrorMessage = res.data?.error || 'License access denied by server.';
        this.anchorRemainingSec = 0;
        this.emit();
        return { ok: false, revoked: true };
      }
    } catch {
      // Network lost during active session -> immediately pause/lock workspace and auto-reconnect
      this.connectionStatus = this.connectionStatus === 'connected' ? 'reconnecting' : 'disconnected';
      this.connectionError = 'Internet connection lost. Reconnecting to Coding Adventure 1 server...';
      this.scheduleReconnect();
      this.emit();
      return { ok: false, networkError: true };
    }
  }

  async endSession(reason = 'app_closed') {
    this.stopLoops();
    if (!this.clientToken) return { ok: true };
    try {
      await requestJson(
        `${this.serverUrl}/api/ca1-monitor`,
        'POST',
        { action: 'end_session', reason },
        { 'x-ca1-client-token': this.clientToken },
        3000
      );
    } catch {
      // ignore network error during exit
    }
    this.sessionActive = false;
    this.sessionStatus = 'ended';
    this.anchorRemainingSec = 0;
    this.emit();
    return { ok: true };
  }

  async getProtectedSolution(sessionId, exerciseId) {
    if (!this.clientToken) {
      return { ok: false, error: 'Online license required to view protected solutions.' };
    }
    try {
      const qs = `action=get_solution&sessionId=${encodeURIComponent(sessionId)}&exerciseId=${encodeURIComponent(exerciseId)}`;
      const res = await requestJson(
        `${this.serverUrl}/api/ca1-monitor?${qs}`,
        'GET',
        null,
        { 'x-ca1-client-token': this.clientToken }
      );
      if (res.status === 200 && res.data?.ok) {
        return { ok: true, solution: res.data.solution };
      }
      return { ok: false, code: res.data?.code, error: res.data?.error || 'Solution access denied.' };
    } catch {
      return { ok: false, error: 'Internet connection required to retrieve protected solution.' };
    }
  }

  async startupVerify() {
    this.connectionStatus = 'reconnecting';
    this.emit();
    if (this.clientToken) {
      await this.sendHeartbeat();
      if (this.authorized) {
        this.startLoops();
      }
    } else {
      const h = await this.checkHealth();
      if (!h.ok) this.scheduleReconnect();
    }
    return this.getSnapshot();
  }

  startLoops() {
    this.stopLoops();
    const hbMs = Math.max(5, this.settings.heartbeat_interval_seconds || 30) * 1000;
    this.heartbeatTimer = setInterval(() => {
      void this.sendHeartbeat();
    }, hbMs);

    // 1-second monotonic countdown ticker
    this.tickTimer = setInterval(() => {
      if (this.sessionActive && this.connectionStatus === 'connected') {
        const rem = this.getRemainingSeconds();
        if (rem <= 0) {
          // Verify expiry with server immediately
          this.sessionActive = false;
          this.sessionStatus = 'expired';
          this.emit();
          void this.sendHeartbeat();
        } else {
          this.emit();
        }
      }
    }, 1000);
  }

  scheduleReconnect() {
    if (this.reconnectTimer) return;
    this.reconnectTimer = setInterval(async () => {
      this.connectionStatus = 'reconnecting';
      this.emit();
      if (this.clientToken) {
        const res = await this.sendHeartbeat();
        if (res?.ok) {
          this.clearReconnect();
        }
      } else {
        const h = await this.checkHealth();
        if (h.ok) this.clearReconnect();
      }
    }, 5000);
  }

  clearReconnect() {
    if (this.reconnectTimer) {
      clearInterval(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  stopLoops() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.tickTimer) {
      clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    this.clearReconnect();
  }
}

module.exports = { OnlineSessionManager, DEFAULT_BACKEND_URL };
