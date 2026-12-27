import React, { useEffect, useState } from 'react';
import {
  KeyRound,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Monitor,
  Wifi,
  WifiOff,
  RefreshCw,
  Settings,
} from 'lucide-react';
import { OnlineSessionSnapshot } from '../types';

function formatLicenseInput(value: string): string {
  const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('CA1')) {
    const body = cleaned.slice(3, 19);
    const groups = ['CA1'];
    for (let i = 0; i < body.length; i += 4) {
      groups.push(body.slice(i, i + 4));
    }
    return groups.join('-');
  }
  return cleaned.slice(0, 23);
}

interface LicenseGateViewProps {
  onBrowserActivated?: () => void;
}

export const LicenseGateView: React.FC<LicenseGateViewProps> = ({ onBrowserActivated }) => {
  const [licenseKey, setLicenseKey] = useState('');
  const [onlineSnap, setOnlineSnap] = useState<OnlineSessionSnapshot | null>(null);
  const [machineId, setMachineId] = useState<string>('');
  const [copiedId, setCopiedId] = useState(false);
  const [showServerCfg, setShowServerCfg] = useState(false);
  const [serverUrlInput, setServerUrlInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [activatedOk, setActivatedOk] = useState(false);

  useEffect(() => {
    const api = window.codingAdventureAPI;
    if (api?.getMachineId) {
      api.getMachineId().then(setMachineId).catch(() => {});
    }
    if (api?.getOnlineStatus) {
      api.getOnlineStatus().then((snap) => {
        setOnlineSnap(snap);
        setServerUrlInput(snap.serverUrl || '');
        if (snap.authErrorMessage) setError(snap.authErrorMessage);
      });
    }
    let unsub: (() => void) | undefined;
    if (api?.onOnlineStatusChanged) {
      unsub = api.onOnlineStatusChanged((snap) => {
        setOnlineSnap(snap);
      });
    }
    return () => {
      if (unsub) unsub();
    };
  }, []);

  const isOffline = Boolean(onlineSnap && onlineSnap.connectionStatus !== 'connected');

  const handleRetryConnection = async () => {
    setError(null);
    if (window.codingAdventureAPI?.verifyOnlineNow) {
      const snap = await window.codingAdventureAPI.verifyOnlineNow();
      setOnlineSnap(snap);
      if (snap.connectionStatus !== 'connected') {
        setError(snap.connectionError || 'Cannot reach the central Coding Adventure 1 server.');
      }
    }
  };

  const handleSaveServerUrl = async () => {
    if (!window.codingAdventureAPI?.setBackendServerUrl) return;
    const res = await window.codingAdventureAPI.setBackendServerUrl(serverUrlInput);
    if (!res.ok) {
      setError(res.error || 'Invalid server URL.');
      return;
    }
    setShowServerCfg(false);
    await handleRetryConnection();
  };

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = licenseKey.trim();
    if (!trimmed) {
      setError('Please enter your Coding Adventure 1 license key.');
      return;
    }

    setSubmitting(true);
    try {
      if (window.codingAdventureAPI?.activateOnlineLicense) {
        const res = await window.codingAdventureAPI.activateOnlineLicense({ key: trimmed });
        if (!res.ok) {
          setError(res.error || 'License verification failed.');
          setSubmitting(false);
          return;
        }
        setActivatedOk(true);
      } else {
        if (!/^CA1-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(trimmed)) {
          setError('Invalid format. Expected CA1-XXXX-XXXX-XXXX-XXXX.');
          setSubmitting(false);
          return;
        }
        window.localStorage.setItem('coding_adventure_1_browser_license', trimmed);
        setActivatedOk(true);
        onBrowserActivated?.();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Activation failed.');
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 55%, #1e3a8a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        color: '#f8fafc',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 470,
          background: '#ffffff',
          color: '#0f172a',
          borderRadius: 18,
          padding: '24px 26px 22px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 10,
            }}
          >
            <KeyRound size={24} color="#ffffff" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Sparkles size={15} color="#f59e0b" />
            <span style={{ fontSize: 12, fontWeight: 800, color: '#2563eb', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Coding Adventure 1 · Python App
            </span>
          </div>
          <h1 style={{ margin: '5px 0 3px', fontSize: 21, fontWeight: 800 }}>
            Online License Activation
          </h1>
          <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
            Active internet connection & valid academy license required.
          </p>
        </div>

        {/* Mandatory Internet Connectivity Banner */}
        {onlineSnap && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              padding: '9px 12px',
              borderRadius: 10,
              marginBottom: 14,
              background: isOffline ? '#fef2f2' : '#ecfdf5',
              border: `1px solid ${isOffline ? '#fecaca' : '#a7f3d0'}`,
              color: isOffline ? '#b91c1c' : '#065f46',
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              {isOffline ? <WifiOff size={15} /> : <Wifi size={15} />}
              {onlineSnap.connectionStatus === 'connected'
                ? 'Connected to Academy Server'
                : onlineSnap.connectionStatus === 'reconnecting'
                ? 'Connecting to Academy Server...'
                : 'No Internet / Server Unreachable'}
            </span>
            <div style={{ display: 'flex', gap: 4 }}>
              {isOffline && (
                <button type="button" className="btn btn-outline btn-sm" onClick={handleRetryConnection}>
                  <RefreshCw size={12} /> Retry
                </button>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                title="Configure server URL"
                onClick={() => setShowServerCfg((s) => !s)}
              >
                <Settings size={13} />
              </button>
            </div>
          </div>
        )}

        {showServerCfg && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            <input
              className="input"
              style={{ fontSize: 12.5, fontFamily: 'monospace' }}
              value={serverUrlInput}
              onChange={(e) => setServerUrlInput(e.target.value)}
              placeholder="https://www.roboticaacademy.com"
            />
            <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveServerUrl}>
              Save
            </button>
          </div>
        )}

        <form onSubmit={handleActivate} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {machineId && (
            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: 10,
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Monitor size={12} /> Device ID
                </div>
                <code style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>{machineId}</code>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  navigator.clipboard?.writeText(machineId);
                  setCopiedId(true);
                  window.setTimeout(() => setCopiedId(false), 1800);
                }}
              >
                {copiedId ? <Check size={13} color="#059669" /> : <Copy size={13} />}
                {copiedId ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5, color: '#334155' }}>
              Student License Key
            </label>
            <input
              className="input"
              style={{
                fontFamily: 'Cascadia Code, Consolas, monospace',
                fontSize: 15,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '10px 12px',
              }}
              placeholder="CA1-XXXX-XXXX-XXXX-XXXX"
              value={licenseKey}
              onChange={(e) => {
                setLicenseKey(formatLicenseInput(e.target.value));
                if (error) setError(null);
              }}
              autoFocus
              disabled={submitting || activatedOk || isOffline}
            />
          </div>

          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                borderRadius: 10,
                padding: '9px 12px',
                fontSize: 12.5,
              }}
            >
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          {activatedOk && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                color: '#065f46',
                borderRadius: 10,
                padding: '9px 12px',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={16} /> Verified with server! Launching Coding Adventure 1...
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: '11px 16px', fontSize: 14, marginTop: 2 }}
            disabled={submitting || activatedOk || isOffline}
          >
            <ShieldCheck size={17} />
            {submitting ? 'Authenticating with Server...' : isOffline ? 'Internet Connection Required' : 'Verify License & Launch'}
          </button>
        </form>

        <div
          style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid #e2e8f0',
            fontSize: 11.5,
            color: '#64748b',
            textAlign: 'center',
          }}
        >
          <strong>Online-Managed 1-Device License</strong> · Server-enforced 10-minute sessions & live telemetry.
        </div>
      </div>
    </div>
  );
};
