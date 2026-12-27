import React from 'react';
import {
  Wifi,
  WifiOff,
  RefreshCw,
  Clock,
  ShieldAlert,
  Play,
  KeyRound,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { OnlineSessionSnapshot } from '../types';

export function formatCountdown(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export const ConnectionAndTimerBar: React.FC<{
  snapshot: OnlineSessionSnapshot | null;
}> = ({ snapshot }) => {
  if (!snapshot) return null;

  const connColor =
    snapshot.connectionStatus === 'connected'
      ? { bg: '#ecfdf5', text: '#059669', dot: '#10b981', label: 'Connected' }
      : snapshot.connectionStatus === 'reconnecting'
      ? { bg: '#fffbeb', text: '#b45309', dot: '#f59e0b', label: 'Reconnecting...' }
      : { bg: '#fef2f2', text: '#dc2626', dot: '#ef4444', label: 'Disconnected' };

  const rem = snapshot.remainingSeconds;
  const timerStyle =
    rem <= 30
      ? { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' }
      : rem <= 60
      ? { bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' }
      : rem <= 120
      ? { bg: '#fffbeb', text: '#b45309', border: '#fde68a' }
      : { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span
        className="pill"
        style={{ background: connColor.bg, color: connColor.text, border: `1px solid ${connColor.dot}44` }}
        title={`Backend: ${snapshot.serverUrl}`}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: connColor.dot,
            display: 'inline-block',
          }}
        />
        {connColor.label}
      </span>

      {snapshot.sessionActive && (
        <span
          className="pill"
          style={{
            background: timerStyle.bg,
            color: timerStyle.text,
            border: `1px solid ${timerStyle.border}`,
            fontFamily: 'Cascadia Code, Consolas, monospace',
            fontSize: 12.5,
          }}
          title="Server-enforced session countdown"
        >
          <Clock size={13} /> {formatCountdown(rem)}
        </span>
      )}
    </div>
  );
};

export const SessionWarningBanner: React.FC<{
  snapshot: OnlineSessionSnapshot | null;
}> = ({ snapshot }) => {
  if (!snapshot || !snapshot.sessionActive || snapshot.connectionStatus !== 'connected') return null;
  const rem = snapshot.remainingSeconds;
  if (rem > 120 || rem <= 0) return null;

  let text = '';
  let bg = '#fffbeb';
  let border = '#fde68a';
  let color = '#92400e';

  if (rem <= 30) {
    text = `30 seconds remaining (${formatCountdown(rem)})! Your Python code and progress will be saved automatically before the session locks.`;
    bg = '#fef2f2';
    border = '#fecaca';
    color = '#b91c1c';
  } else if (rem <= 60) {
    text = `1 minute remaining (${formatCountdown(rem)}) in your coding session. Wrap up your current line of code!`;
    bg = '#fff7ed';
    border = '#fed7aa';
    color = '#9a3412';
  } else {
    text = `2 minutes remaining (${formatCountdown(rem)}) in your coding session.`;
  }

  return (
    <div
      style={{
        background: bg,
        borderBottom: `1px solid ${border}`,
        color,
        padding: '8px 22px',
        fontSize: 13,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <AlertTriangle size={16} />
      <span>{text}</span>
    </div>
  );
};

export const WorkspaceLockOverlay: React.FC<{
  snapshot: OnlineSessionSnapshot | null;
  startingSession: boolean;
  onStartSession: () => void;
  onRetryConnection: () => void;
  onSwitchLicense: () => void;
}> = ({ snapshot, startingSession, onStartSession, onRetryConnection, onSwitchLicense }) => {
  if (!snapshot) return null;

  // 1. Internet / Backend Connection Lost -> Lock Workspace
  if (snapshot.connectionStatus !== 'connected') {
    return (
      <div className="modal-backdrop" style={{ background: 'rgba(15, 23, 42, 0.86)', zIndex: 2000 }}>
        <div className="modal-card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: snapshot.connectionStatus === 'reconnecting' ? '#fffbeb' : '#fef2f2',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            {snapshot.connectionStatus === 'reconnecting' ? (
              <RefreshCw size={28} color="#d97706" />
            ) : (
              <WifiOff size={28} color="#dc2626" />
            )}
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>
            {snapshot.connectionStatus === 'reconnecting'
              ? 'Reconnecting to Server...'
              : 'Internet Connection Lost'}
          </h2>
          <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.55 }}>
            {snapshot.connectionError ||
              'Coding Adventure 1 requires an active connection to the central academy server. Your workspace is paused and your code is safely saved locally.'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
            <button className="btn btn-primary" onClick={onRetryConnection}>
              <Wifi size={15} /> Check Connection Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. License Revoked / Expired / Deactivated -> Deny Access Immediately
  if (!snapshot.authorized) {
    return (
      <div className="modal-backdrop" style={{ background: 'rgba(15, 23, 42, 0.9)', zIndex: 2000 }}>
        <div className="modal-card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#fef2f2',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <ShieldAlert size={28} color="#dc2626" />
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: 20, color: '#991b1b' }}>
            License Access Denied
          </h2>
          <p style={{ margin: '0 0 18px', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.55 }}>
            {snapshot.authErrorMessage ||
              'Your Coding Adventure 1 license is invalid, expired, or has been revoked by the administrator.'}
          </p>
          <button className="btn btn-primary" onClick={onSwitchLicense}>
            <KeyRound size={15} /> Enter a Valid License Key
          </button>
        </div>
      </div>
    );
  }

  // 3. Online & Licensed, but NO Active Coding Session (Start Lobby or Session Expired / Terminated)
  if (!snapshot.sessionActive) {
    const isExpired = snapshot.sessionStatus === 'expired';
    const isTerminated = snapshot.sessionStatus === 'terminated';
    const mins = snapshot.settings?.session_duration_minutes || 10;

    return (
      <div className="modal-backdrop" style={{ background: 'rgba(15, 23, 42, 0.82)', zIndex: 1800 }}>
        <div className="modal-card" style={{ maxWidth: 500, textAlign: 'center' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: isExpired || isTerminated ? '#fffbeb' : '#eff6ff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <Clock size={28} color={isExpired || isTerminated ? '#d97706' : '#2563eb'} />
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: 21 }}>
            {isExpired
              ? 'Your Coding Session Has Expired'
              : isTerminated
              ? 'Session Ended by Administrator'
              : `Ready for Your ${mins}-Minute Python Session?`}
          </h2>
          <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.55 }}>
            {isExpired
              ? `Your ${mins}-minute coding session finished. All of your Python code, exercises, and progress have been saved locally.`
              : isTerminated
              ? 'Your tutor or administrator ended the current coding session. Your code and progress were saved locally.'
              : `Connected as ${snapshot.student?.student_name || 'Student'} (${snapshot.license?.license_key_masked || ''}). Click below to start a server-verified ${mins}-minute coding session.`}
          </p>
          {(isExpired || isTerminated) && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: '#ecfdf5',
                color: '#065f46',
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: 12.5,
                fontWeight: 700,
                marginBottom: 16,
              }}
            >
              <CheckCircle2 size={14} /> Project & Python code preserved locally
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 4 }}>
            <button
              className="btn btn-primary"
              style={{ padding: '10px 20px', fontSize: 14.5 }}
              onClick={onStartSession}
              disabled={startingSession}
            >
              <Play size={16} />
              {startingSession ? 'Authorizing Session...' : `Start New ${mins}-Minute Session`}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
