import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Film,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { SESSION_VIDEOS } from '../data/videoStoryboards';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';

interface ConceptVideoPlayerProps {
  sessionId: number;
  onFinished?: () => void;
}

export const ConceptVideoPlayer: React.FC<ConceptVideoPlayerProps> = ({
  sessionId,
  onFinished,
}) => {
  const storyboard = SESSION_VIDEOS[sessionId];
  const [playing, setPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [watched, setWatched] = useState(false);
  const lastSpokenSceneRef = useRef<number>(-1);

  if (!storyboard) return null;

  const totalDuration = storyboard.scenes.reduce((acc, s) => acc + s.durationSec, 0);

  // Determine current scene index & local progress
  let acc = 0;
  let sceneIndex = 0;
  let sceneElapsed = 0;
  for (let i = 0; i < storyboard.scenes.length; i++) {
    const dur = storyboard.scenes[i].durationSec;
    if (elapsedSec < acc + dur || i === storyboard.scenes.length - 1) {
      sceneIndex = i;
      sceneElapsed = Math.max(0, Math.min(dur, elapsedSec - acc));
      break;
    }
    acc += dur;
  }

  const currentScene = storyboard.scenes[sceneIndex];
  const sceneRatio = currentScene.durationSec > 0 ? sceneElapsed / currentScene.durationSec : 1;

  // Reset when switching sessions
  useEffect(() => {
    setPlaying(false);
    setElapsedSec(0);
    setWatched(false);
    lastSpokenSceneRef.current = -1;
    window.speechSynthesis?.cancel();
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, [sessionId]);

  // Playback tick loop
  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 0.1 * speed;
        if (next >= totalDuration) {
          setPlaying(false);
          setWatched(true);
          onFinished?.();
          return totalDuration;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [playing, speed, totalDuration]);

  // Built-in Web Speech voiceover synced per scene
  useEffect(() => {
    if (!playing || muted || !('speechSynthesis' in window)) {
      if (!playing || muted) {
        window.speechSynthesis?.cancel();
      }
      return;
    }
    if (lastSpokenSceneRef.current !== sceneIndex) {
      lastSpokenSceneRef.current = sceneIndex;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(currentScene.narration);
      utter.rate = Math.min(1.5, Math.max(0.8, speed * 1.02));
      utter.pitch = 1.02;
      window.speechSynthesis.speak(utter);
    }
  }, [playing, muted, sceneIndex, speed, currentScene.narration]);

  const handleTogglePlay = () => {
    if (elapsedSec >= totalDuration) {
      setElapsedSec(0);
      lastSpokenSceneRef.current = -1;
      setPlaying(true);
      return;
    }
    if (playing) {
      window.speechSynthesis?.cancel();
      setPlaying(false);
    } else {
      lastSpokenSceneRef.current = -1;
      setPlaying(true);
    }
  };

  const handleRestart = () => {
    window.speechSynthesis?.cancel();
    lastSpokenSceneRef.current = -1;
    setElapsedSec(0);
    setPlaying(true);
  };

  const jumpToScene = (idx: number) => {
    let target = 0;
    for (let i = 0; i < idx; i++) target += storyboard.scenes[i].durationSec;
    window.speechSynthesis?.cancel();
    lastSpokenSceneRef.current = -1;
    setElapsedSec(target);
  };

  const formatClock = (sec: number) => {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  const codeLines = (currentScene.code || '').split('\n');
  const visibleCodeCount = Math.max(1, Math.ceil(codeLines.length * Math.min(1, sceneRatio * 1.45)));

  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: 'hidden',
        border: '1px solid #1e293b',
        background: '#0b1120',
        color: '#f8fafc',
      }}
    >
      {/* Top Label Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          background: '#111827',
          borderBottom: '1px solid #1f2937',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Film size={16} color={storyboard.accent} />
          <strong style={{ fontSize: 13.5 }}>
            Concept Explainer Video · Session {sessionId}: {storyboard.title}
          </strong>
          <span
            className="pill"
            style={{ background: `${storyboard.accent}25`, color: '#e2e8f0', fontSize: 11 }}
          >
            {formatClock(totalDuration)} mini-lesson
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {watched && (
            <span className="pill pill-green" style={{ fontSize: 11 }}>
              <CheckCircle2 size={12} /> Watched
            </span>
          )}
          <span style={{ fontSize: 11.5, color: '#94a3b8' }}>
            Watch before starting the exercises
          </span>
        </div>
      </div>

      {/* 16:9 Animated Cinema Stage */}
      <div
        onClick={handleTogglePlay}
        style={{
          position: 'relative',
          minHeight: 270,
          padding: '24px 28px',
          background: `radial-gradient(circle at 85% 20%, ${storyboard.accent}35 0%, #0f172a 55%, #090d16 100%)`,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Scene Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#93c5fd',
              background: 'rgba(30, 41, 59, 0.75)',
              padding: '4px 10px',
              borderRadius: 999,
              border: `1px solid ${storyboard.accent}55`,
            }}
          >
            {currentScene.label}
          </span>
          <span style={{ fontSize: 28 }}>{storyboard.emoji}</span>
        </div>

        {/* Animated Stage Content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 23, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>
            {currentScene.headline}
          </h2>

          {currentScene.visualType !== 'code' && currentScene.bullets && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
              {currentScene.bullets.map((b, idx) => {
                const revealThreshold = idx / currentScene.bullets!.length;
                const visible = !playing && elapsedSec === 0 ? true : sceneRatio >= revealThreshold * 0.65;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      background:
                        currentScene.visualType === 'tip'
                          ? 'rgba(245, 158, 11, 0.16)'
                          : 'rgba(30, 41, 59, 0.85)',
                      border:
                        currentScene.visualType === 'tip'
                          ? '1px solid rgba(251, 191, 36, 0.45)'
                          : `1px solid ${storyboard.accent}60`,
                      fontSize: 14,
                      fontWeight: 600,
                      color: currentScene.visualType === 'tip' ? '#fde68a' : '#f1f5f9',
                      opacity: visible ? 1 : 0.2,
                      transform: visible ? 'translateY(0)' : 'translateY(6px)',
                      transition: 'opacity 0.35s ease, transform 0.35s ease',
                    }}
                  >
                    {currentScene.visualType === 'tip' && <Sparkles size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />}
                    {b}
                  </div>
                );
              })}
            </div>
          )}

          {currentScene.visualType === 'code' && currentScene.code && (
            <div className="grid-2" style={{ gap: 14, alignItems: 'stretch' }}>
              <div
                style={{
                  background: '#141824',
                  border: '1px solid #2b3245',
                  borderRadius: 12,
                  overflow: 'hidden',
                }}
              >
                <div className="mac-titlebar" style={{ padding: '6px 10px' }}>
                  <div className="mac-dots">
                    <span className="mac-dot red" style={{ width: 9, height: 9 }} />
                    <span className="mac-dot yellow" style={{ width: 9, height: 9 }} />
                    <span className="mac-dot green" style={{ width: 9, height: 9 }} />
                  </div>
                  <span style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'monospace' }}>demo.py</span>
                  <span style={{ width: 28 }} />
                </div>
                <div
                  style={{
                    padding: '10px 12px',
                    fontFamily: 'Cascadia Code, Consolas, monospace',
                    fontSize: 13,
                    lineHeight: 1.55,
                  }}
                >
                  {codeLines.map((ln, idx) => (
                    <div
                      key={idx}
                      style={{
                        opacity: idx < visibleCodeCount ? 1 : 0.15,
                        transition: 'opacity 0.3s ease',
                        whiteSpace: 'pre',
                      }}
                    >
                      {renderHighlightedPythonLine(ln)}
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: '#020617',
                  border: '1px solid #1e293b',
                  borderRadius: 12,
                  padding: '10px 14px',
                  fontFamily: 'Cascadia Code, Consolas, monospace',
                  fontSize: 13,
                  color: '#7ee787',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span style={{ fontSize: 10.5, color: '#64748b', textTransform: 'uppercase', marginBottom: 6 }}>
                  Console Output
                </span>
                <pre
                  style={{
                    margin: 0,
                    whiteSpace: 'pre-wrap',
                    opacity: sceneRatio > 0.55 || (!playing && elapsedSec === 0) ? 1 : 0.2,
                    transition: 'opacity 0.4s ease',
                  }}
                >
                  {currentScene.output || ''}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Subtitles / Closed Captions Bar */}
        <div
          style={{
            background: 'rgba(2, 6, 23, 0.78)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            borderRadius: 10,
            padding: '9px 14px',
            fontSize: 13.5,
            lineHeight: 1.5,
            color: '#e2e8f0',
          }}
        >
          {currentScene.narration}
        </div>

        {/* Center Play Overlay when paused at start */}
        {!playing && elapsedSec === 0 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(2, 6, 23, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: storyboard.accent,
                color: '#ffffff',
                padding: '13px 22px',
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 15,
                boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
              }}
            >
              <Play size={18} fill="#ffffff" /> Play Concept Video ({formatClock(totalDuration)})
            </div>
          </div>
        )}
      </div>

      {/* Video Player Controls */}
      <div
        style={{
          background: '#111827',
          borderTop: '1px solid #1f2937',
          padding: '10px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {/* Scrubbable Progress Bar */}
        <input
          type="range"
          min={0}
          max={totalDuration}
          step={0.1}
          value={elapsedSec}
          onChange={(e) => {
            lastSpokenSceneRef.current = -1;
            setElapsedSec(Number(e.target.value));
          }}
          style={{ width: '100%', accentColor: storyboard.accent, cursor: 'pointer' }}
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className="btn btn-primary btn-sm" onClick={handleTogglePlay}>
              {playing ? <Pause size={14} /> : <Play size={14} />}
              {playing ? 'Pause' : elapsedSec >= totalDuration ? 'Replay' : 'Play'}
            </button>
            <button
              className="btn btn-outline btn-sm"
              style={{ background: '#1e293b', color: '#e2e8f0', borderColor: '#334155' }}
              onClick={handleRestart}
              title="Restart video"
            >
              <RotateCcw size={13} />
            </button>
            <button
              className="btn btn-outline btn-sm"
              style={{ background: '#1e293b', color: '#e2e8f0', borderColor: '#334155' }}
              onClick={() => setMuted((m) => !m)}
              title={muted ? 'Unmute voiceover' : 'Mute voiceover'}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {muted ? 'Muted' : 'Voice'}
            </button>
            <button
              className="btn btn-outline btn-sm"
              style={{ background: '#1e293b', color: '#cbd5e1', borderColor: '#334155' }}
              onClick={() => setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 0.85 : 1))}
            >
              {speed}x
            </button>
            <span style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace' }}>
              {formatClock(elapsedSec)} / {formatClock(totalDuration)}
            </span>
          </div>

          {/* Scene Jump Pills */}
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {storyboard.scenes.map((sc, idx) => (
              <button
                key={sc.label}
                onClick={() => jumpToScene(idx)}
                style={{
                  padding: '4px 9px',
                  borderRadius: 7,
                  border: '1px solid',
                  borderColor: idx === sceneIndex ? storyboard.accent : '#334155',
                  background: idx === sceneIndex ? `${storyboard.accent}35` : '#1e293b',
                  color: idx === sceneIndex ? '#ffffff' : '#94a3b8',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
