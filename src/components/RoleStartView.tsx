import React, { useEffect, useState } from 'react';
import {
  GraduationCap,
  Backpack,
  Sparkles,
  Link2,
  Copy,
  Check,
  Wifi,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { RoleConfig } from '../types';

interface RoleStartViewProps {
  existingStudentName?: string;
  existingTutorId?: string;
  onSelectStudent: (payload: {
    studentName: string;
    avatarEmoji: string;
    tutorId: string;
    tutorHost: string;
  }) => Promise<string | null>;
  onSelectTutor: (payload: { tutorName: string }) => Promise<RoleConfig>;
}

const AVATARS = ['🦊', '🦉', '🐼', '🚀', '🦁', '🐙', '🦄', '🤖'];

export const RoleStartView: React.FC<RoleStartViewProps> = ({
  existingStudentName = '',
  existingTutorId = '',
  onSelectStudent,
  onSelectTutor,
}) => {
  const [chosenRole, setChosenRole] = useState<'student' | 'tutor' | null>(null);
  const [studentName, setStudentName] = useState(existingStudentName);
  const [avatarEmoji, setAvatarEmoji] = useState('🦊');
  const [tutorIdInput, setTutorIdInput] = useState(existingTutorId);
  const [tutorHost, setTutorHost] = useState('127.0.0.1');
  const [tutorName, setTutorName] = useState('');
  const [tutorPreview, setTutorPreview] = useState<{
    tutorId: string;
    lanIp: string;
    port: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (chosenRole === 'tutor' && !tutorPreview) {
      if (window.codingAdventureAPI?.getTutorProfile) {
        window.codingAdventureAPI.getTutorProfile().then((info) => {
          setTutorPreview({ tutorId: info.tutorId, lanIp: info.lanIp, port: info.port });
          if (!tutorName && info.tutorName && info.tutorName !== 'Tutor') {
            setTutorName(info.tutorName);
          }
        });
      } else {
        const storedId =
          window.localStorage.getItem('coding_adventure_1_tutor_id') || 'TUTOR-YYRX-WGN5';
        window.localStorage.setItem('coding_adventure_1_tutor_id', storedId);
        setTutorPreview({ tutorId: storedId, lanIp: window.location.hostname || 'localhost', port: 5173 });
      }
    }
  }, [chosenRole]);

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanName = studentName.trim();
    const cleanTutorId = tutorIdInput.trim().toUpperCase();
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanTutorId || cleanTutorId.length < 4) {
      setError('Please enter your Tutor ID (e.g. TUTOR-XXXX-XXXX) to connect your progress.');
      return;
    }
    setBusy(true);
    const err = await onSelectStudent({
      studentName: cleanName,
      avatarEmoji,
      tutorId: cleanTutorId,
      tutorHost: tutorHost.trim() || '127.0.0.1',
    });
    setBusy(false);
    if (err) setError(err);
  };

  const handleTutorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await onSelectTutor({ tutorName: tutorName.trim() || 'Tutor' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open Tutor workspace.');
    } finally {
      setBusy(false);
    }
  };

  const copyTutorId = () => {
    if (!tutorPreview) return;
    navigator.clipboard?.writeText(tutorPreview.tutorId);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #1d4ed8 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 28,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 780,
          background: '#ffffff',
          borderRadius: 20,
          padding: '32px 34px',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Sparkles size={20} color="#f59e0b" />
            <span style={{ fontWeight: 800, fontSize: 13.5, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Coding Adventure 1
            </span>
          </div>
          <h1 style={{ margin: '0 0 6px', fontSize: 26, fontWeight: 800, color: '#0f172a' }}>
            Who is using Coding Adventure 1 today?
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
            Choose your workspace. Students connect using their Tutor ID so progress, homework, and reports sync automatically.
          </p>
        </div>

        {/* Role Picker Cards */}
        <div className="grid-2" style={{ marginBottom: 22 }}>
          <button
            type="button"
            onClick={() => {
              setChosenRole('student');
              setError(null);
            }}
            style={{
              padding: '22px 20px',
              borderRadius: 14,
              border: `2px solid ${chosenRole === 'student' ? '#2563eb' : '#e2e8f0'}`,
              background: chosenRole === 'student' ? '#eff6ff' : '#f8fafc',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s',
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: '#2563eb',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <Backpack size={24} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>I am a Student</div>
            <div style={{ fontSize: 13, color: '#475569', marginTop: 4, lineHeight: 1.45 }}>
              Enter your Tutor ID to start your 36-session Python adventure and automatically send progress & homework to your tutor.
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setChosenRole('tutor');
              setError(null);
            }}
            style={{
              padding: '22px 20px',
              borderRadius: 14,
              border: `2px solid ${chosenRole === 'tutor' ? '#7c3aed' : '#e2e8f0'}`,
              background: chosenRole === 'tutor' ? '#f5f3ff' : '#f8fafc',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s',
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: '#7c3aed',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <GraduationCap size={24} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>I am a Tutor</div>
            <div style={{ fontSize: 13, color: '#475569', marginTop: 4, lineHeight: 1.45 }}>
              Get your shareable Tutor ID, receive connected students' progress & reports, review homework, and write session notes.
            </div>
          </button>
        </div>

        {/* Student Form */}
        {chosenRole === 'student' && (
          <form onSubmit={handleStudentSubmit} className="card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div className="grid-2">
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                  Student Name
                </label>
                <input
                  className="input"
                  placeholder="e.g. Alex"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  autoFocus
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                  Tutor ID (Required to Connect)
                </label>
                <input
                  className="input"
                  style={{ fontFamily: 'Cascadia Code, Consolas, monospace', textTransform: 'uppercase' }}
                  placeholder="TUTOR-XXXX-XXXX"
                  value={tutorIdInput}
                  onChange={(e) => setTutorIdInput(e.target.value.toUpperCase())}
                />
              </div>
            </div>

            <div className="grid-2">
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                  Choose Your Avatar
                </label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {AVATARS.map((a) => (
                    <button
                      type="button"
                      key={a}
                      onClick={() => setAvatarEmoji(a)}
                      style={{
                        fontSize: 20,
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        border: avatarEmoji === a ? '2px solid #2563eb' : '1px solid #cbd5e1',
                        background: avatarEmoji === a ? '#dbeafe' : '#ffffff',
                        cursor: 'pointer',
                      }}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                  Tutor PC Address <span style={{ fontWeight: 400, color: '#64748b' }}>(optional, for Wi-Fi sync)</span>
                </label>
                <input
                  className="input"
                  style={{ fontFamily: 'Cascadia Code, Consolas, monospace', fontSize: 13 }}
                  placeholder="127.0.0.1 (same PC) or 192.168.x.x"
                  value={tutorHost}
                  onChange={(e) => setTutorHost(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#b91c1c', background: '#fef2f2', padding: '9px 12px', borderRadius: 8, fontSize: 13 }}>
                <AlertCircle size={15} /> {error}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary" disabled={busy}>
                <Link2 size={16} /> {busy ? 'Connecting...' : 'Connect to Tutor & Start Adventure'} <ArrowRight size={15} />
              </button>
            </div>
          </form>
        )}

        {/* Tutor Form */}
        {chosenRole === 'tutor' && (
          <form onSubmit={handleTutorSubmit} className="card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="grid-2">
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                  Tutor Name
                </label>
                <input
                  className="input"
                  placeholder="e.g. Coach Andrew"
                  value={tutorName}
                  onChange={(e) => setTutorName(e.target.value)}
                  autoFocus
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                  Your Shareable Tutor ID
                </label>
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    className="input"
                    readOnly
                    value={tutorPreview?.tutorId || 'Generating...'}
                    style={{ fontFamily: 'Cascadia Code, Consolas, monospace', fontWeight: 800, color: '#5b21b6', background: '#f5f3ff' }}
                  />
                  <button type="button" className="btn btn-outline btn-sm" onClick={copyTutorId}>
                    {copied ? <Check size={14} color="#059669" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            </div>

            {tutorPreview && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#475569', background: '#ffffff', padding: '9px 12px', borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <Wifi size={15} color="#059669" />
                <span>
                  Students on this PC connect with <strong>{tutorPreview.tutorId}</strong>. Students on another laptop on the same Wi-Fi also enter Tutor PC Address: <strong>{tutorPreview.lanIp}</strong>.
                </span>
              </div>
            )}

            {error && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#b91c1c', background: '#fef2f2', padding: '9px 12px', borderRadius: 8, fontSize: 13 }}>
                <AlertCircle size={15} /> {error}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-purple" disabled={busy}>
                <GraduationCap size={16} /> {busy ? 'Opening...' : 'Open Tutor Workspace'} <ArrowRight size={15} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
