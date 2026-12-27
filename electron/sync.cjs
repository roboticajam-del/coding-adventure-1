const http = require('http');
const os = require('os');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SYNC_PORT = 47821;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

let syncServer = null;
let activeTutorId = null;

function generateTutorId() {
  const bytes = crypto.randomBytes(8);
  let p1 = '';
  let p2 = '';
  for (let i = 0; i < 4; i++) p1 += ALPHABET[bytes[i] % ALPHABET.length];
  for (let i = 4; i < 8; i++) p2 += ALPHABET[bytes[i] % ALPHABET.length];
  return `TUTOR-${p1}-${p2}`;
}

function getLocalLanIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

function getSyncRoot(dataDir) {
  const dir = path.join(dataDir, 'tutor-sync');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function getTutorFolder(dataDir, tutorId) {
  const safeId = String(tutorId || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const dir = path.join(getSyncRoot(dataDir), safeId || 'DEFAULT');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function getRoleConfigPath(dataDir) {
  return path.join(dataDir, 'role-config.json');
}

function loadRoleConfig(dataDir) {
  try {
    const p = getRoleConfigPath(dataDir);
    if (!fs.existsSync(p)) return null;
    return JSON.parse(fs.readFileSync(p, 'utf-8'));
  } catch {
    return null;
  }
}

function saveRoleConfig(dataDir, config) {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(getRoleConfigPath(dataDir), JSON.stringify(config, null, 2), 'utf-8');
  return config;
}

function getOrCreateTutorProfile(dataDir, tutorName = '') {
  const p = path.join(dataDir, 'tutor-profile.json');
  let profile = null;
  if (fs.existsSync(p)) {
    try {
      profile = JSON.parse(fs.readFileSync(p, 'utf-8'));
    } catch {
      profile = null;
    }
  }
  if (!profile || !profile.tutorId) {
    profile = {
      tutorId: generateTutorId(),
      tutorName: tutorName || 'Tutor',
      createdAt: new Date().toISOString(),
    };
  } else if (tutorName && tutorName.trim()) {
    profile.tutorName = tutorName.trim();
  }
  fs.writeFileSync(p, JSON.stringify(profile, null, 2), 'utf-8');
  return profile;
}

/**
 * Merge student progress with tutor feedback so neither side overwrites the other!
 * - Student owns: lessonCompleted, exampleRunOrTraced, reviewCompleted, completedExercises,
 *   exerciseCode, quiz, mistakes, homework.code, homework.attachedFile, homework.submittedAt
 * - Tutor owns: tutorNotes, homework.tutorComment, homework.reviewedAt, and homework.status when tutor reviewed newer than student submit
 */
function mergeStudentRecords(existing, incomingFromStudent) {
  if (!existing) return incomingFromStudent;
  const mergedSessions = { ...(incomingFromStudent.sessions || {}) };
  for (let i = 1; i <= 36; i++) {
    const exS = existing.sessions?.[i];
    const inS = incomingFromStudent.sessions?.[i];
    if (!exS && inS) {
      mergedSessions[i] = inS;
      continue;
    }
    if (exS && !inS) {
      mergedSessions[i] = exS;
      continue;
    }
    if (!exS || !inS) continue;

    const tutorReviewedTime = exS.homework?.reviewedAt ? Date.parse(exS.homework.reviewedAt) : 0;
    const studentSubmitTime = inS.homework?.submittedAt ? Date.parse(inS.homework.submittedAt) : 0;
    const keepTutorStatus =
      tutorReviewedTime > 0 &&
      (exS.homework.status === 'completed' ||
        (exS.homework.status === 'needs_revision' && tutorReviewedTime >= studentSubmitTime));

    mergedSessions[i] = {
      ...inS,
      homework: {
        ...inS.homework,
        status: keepTutorStatus ? exS.homework.status : inS.homework.status,
        tutorComment: exS.homework.tutorComment || inS.homework.tutorComment || '',
        reviewedAt: exS.homework.reviewedAt || inS.homework.reviewedAt,
      },
      tutorNotes: exS.tutorNotes?.updatedAt ? exS.tutorNotes : inS.tutorNotes,
    };
  }

  return {
    ...incomingFromStudent,
    currentSessionId: existing.tutorAssignedSessionId || incomingFromStudent.currentSessionId,
    tutorAssignedSessionId: existing.tutorAssignedSessionId,
    sessions: mergedSessions,
    lastSyncedAt: new Date().toISOString(),
  };
}

function saveSyncedStudentLocally(dataDir, tutorId, studentProfile, fromTutor = false) {
  const folder = getTutorFolder(dataDir, tutorId);
  const filePath = path.join(folder, `${studentProfile.id}.json`);
  let existing = null;
  if (fs.existsSync(filePath)) {
    try {
      existing = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch {
      existing = null;
    }
  }
  const finalRecord = fromTutor
    ? { ...studentProfile, lastSyncedAt: new Date().toISOString() }
    : mergeStudentRecords(existing, studentProfile);

  fs.writeFileSync(filePath, JSON.stringify(finalRecord, null, 2), 'utf-8');
  return finalRecord;
}

function loadAllSyncedStudentsForTutor(dataDir, tutorId) {
  const folder = getTutorFolder(dataDir, tutorId);
  const files = fs.readdirSync(folder).filter((f) => f.endsWith('.json'));
  const students = [];
  for (const f of files) {
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(folder, f), 'utf-8'));
      if (parsed && parsed.id) students.push(parsed);
    } catch {
      // skip corrupt
    }
  }
  return students;
}

function startTutorSyncServer(dataDir, tutorId, onStudentSynced) {
  activeTutorId = String(tutorId || '').toUpperCase().trim();
  if (syncServer) {
    return Promise.resolve({
      ok: true,
      tutorId: activeTutorId,
      port: SYNC_PORT,
      lanIp: getLocalLanIp(),
    });
  }

  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }

      const urlObj = new URL(req.url || '/', `http://127.0.0.1:${SYNC_PORT}`);

      if (req.method === 'GET' && urlObj.pathname === '/api/ping') {
        const reqTutorId = (urlObj.searchParams.get('tutorId') || '').toUpperCase().trim();
        const match = reqTutorId === activeTutorId;
        res.writeHead(match ? 200 : 403, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            ok: match,
            tutorId: match ? activeTutorId : undefined,
            error: match ? undefined : 'Tutor ID does not match this Tutor station.',
          })
        );
        return;
      }

      if (req.method === 'POST' && urlObj.pathname === '/api/sync/student') {
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
          if (body.length > 10 * 1024 * 1024) req.destroy();
        });
        req.on('end', () => {
          try {
            const payload = JSON.parse(body);
            const reqTutorId = (payload.tutorId || '').toUpperCase().trim();
            if (reqTutorId !== activeTutorId) {
              res.writeHead(403, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ ok: false, error: 'Tutor ID mismatch.' }));
              return;
            }
            const merged = saveSyncedStudentLocally(dataDir, activeTutorId, payload.student, false);
            if (onStudentSynced) onStudentSynced(merged);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true, student: merged }));
          } catch (err) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: false, error: String(err) }));
          }
        });
        return;
      }

      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'Not found' }));
    });

    server.on('error', (err) => {
      console.warn('Tutor sync server port busy or unavailable, using local sync folder:', err.message);
      resolve({
        ok: true,
        tutorId: activeTutorId,
        port: SYNC_PORT,
        lanIp: getLocalLanIp(),
        localFolderOnly: true,
      });
    });

    server.listen(SYNC_PORT, '0.0.0.0', () => {
      syncServer = server;
      resolve({
        ok: true,
        tutorId: activeTutorId,
        port: SYNC_PORT,
        lanIp: getLocalLanIp(),
      });
    });
  });
}

function stopTutorSyncServer() {
  if (syncServer) {
    syncServer.close();
    syncServer = null;
  }
}

function postJson(urlStr, payload) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(urlStr);
    const data = JSON.stringify(payload);
    const req = http.request(
      {
        hostname: urlObj.hostname,
        port: urlObj.port || SYNC_PORT,
        path: urlObj.pathname + urlObj.search,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
        },
        timeout: 4000,
      },
      (res) => {
        let out = '';
        res.on('data', (c) => (out += c));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(out) });
          } catch {
            resolve({ status: res.statusCode, body: { ok: false, error: 'Invalid server response' } });
          }
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Connection timed out'));
    });
    req.write(data);
    req.end();
  });
}

async function syncStudentToTutor(dataDir, { tutorId, tutorHost, student }) {
  const cleanId = String(tutorId || '').toUpperCase().trim();
  const cleanHost = String(tutorHost || '127.0.0.1').trim() || '127.0.0.1';
  const hostWithPort = cleanHost.includes(':') ? cleanHost : `${cleanHost}:${SYNC_PORT}`;

  // 1. Try live HTTP sync to Tutor station (works across Wi-Fi LAN or localhost)
  try {
    const res = await postJson(`http://${hostWithPort}/api/sync/student`, {
      tutorId: cleanId,
      student,
    });
    if (res.status === 200 && res.body?.ok) {
      // Also mirror into local sync folder if on same machine
      saveSyncedStudentLocally(dataDir, cleanId, res.body.student, true);
      return { ok: true, mode: 'live', student: res.body.student };
    }
    if (res.status === 403) {
      return { ok: false, error: res.body?.error || 'Tutor ID does not match the running Tutor station.' };
    }
  } catch {
    // Live server not reachable (e.g. tutor closed app on same PC) -> fall back to local sync folder
  }

  // 2. Fallback: local Tutor ID sync folder (works seamlessly on same PC even when Tutor app is closed)
  const merged = saveSyncedStudentLocally(dataDir, cleanId, student, false);
  return { ok: true, mode: 'local', student: merged };
}

module.exports = {
  SYNC_PORT,
  generateTutorId,
  getLocalLanIp,
  loadRoleConfig,
  saveRoleConfig,
  getOrCreateTutorProfile,
  startTutorSyncServer,
  stopTutorSyncServer,
  syncStudentToTutor,
  saveSyncedStudentLocally,
  loadAllSyncedStudentsForTutor,
};
