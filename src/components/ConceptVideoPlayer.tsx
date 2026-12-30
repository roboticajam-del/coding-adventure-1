import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Square,
  RotateCcw,
  Volume2,
  VolumeX,
  Film,
  CheckCircle2,
  Sparkles,
  Languages,
} from 'lucide-react';
import { SESSION_VIDEOS } from '../data/videoStoryboards';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';

interface ConceptVideoPlayerProps {
  sessionId: number;
  onFinished?: () => void;
}

type PlayerStatus = 'idle' | 'playing' | 'paused' | 'ended';

const SPEEDS = [0.75, 1, 1.25, 1.5] as const;
const SCENE_GAP_MS = 350;

export const ConceptVideoPlayer: React.FC<ConceptVideoPlayerProps> = ({
  sessionId,
  onFinished,
}) => {
  const storyboard = SESSION_VIDEOS[sessionId];

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [sceneIndex, setSceneIndex] = useState<number>(0);
  const [sceneLocalSec, setSceneLocalSec] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [watched, setWatched] = useState<boolean>(false);
  const [audioFallback, setAudioFallback] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const gapTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const fallbackLastTickRef = useRef<number | null>(null);
  const statusRef = useRef<PlayerStatus>(status);
  const sceneIndexRef = useRef<number>(sceneIndex);
  const speedRef = useRef<number>(speed);
  const mutedRef = useRef<boolean>(muted);
  const onFinishedRef = useRef(onFinished);
  const loadTokenRef = useRef<number>(0);

  statusRef.current = status;
  sceneIndexRef.current = sceneIndex;
  speedRef.current = speed;
  mutedRef.current = muted;
  onFinishedRef.current = onFinished;

  const sceneOffsets = useMemo(() => {
    if (!storyboard) return { starts: [0], total: 0 };
    const starts: number[] = [];
    let acc = 0;
    for (const sc of storyboard.scenes) {
      starts.push(acc);
      acc += sc.durationSec;
    }
    return { starts, total: acc };
  }, [storyboard]);

  const clearTimers = useCallback(() => {
    if (gapTimerRef.current !== null) {
      window.clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    fallbackLastTickRef.current = null;
  }, []);

  const stopAudioElement = useCallback(() => {
    loadTokenRef.current += 1;
    const audio = audioRef.current;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.onloadedmetadata = null;
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Load and optionally start playing a specific scene at a local second offset
  const loadScene = useCallback(
    (targetIdx: number, localOffsetSec: number, shouldPlay: boolean) => {
      if (!storyboard) return;
      const myToken = ++loadTokenRef.current;
      const clampedIdx = Math.max(0, Math.min(storyboard.scenes.length - 1, targetIdx));
      const scene = storyboard.scenes[clampedIdx];
      const clampedOffset = Math.max(0, Math.min(scene.durationSec, localOffsetSec));

      clearTimers();
      setSceneIndex(clampedIdx);
      sceneIndexRef.current = clampedIdx;
      setSceneLocalSec(clampedOffset);

      // Preload next scene audio for seamless zero-gap transitions
      const nextScene = storyboard.scenes[clampedIdx + 1];
      if (nextScene?.audioSrc) {
        const preload = new Audio();
        preload.preload = 'auto';
        preload.src = nextScene.audioSrc;
      }

      if (!scene.audioSrc) {
        setAudioFallback(true);
        setAudioError('ملف الصوت غير متوفر لهذا المشهد');
        if (shouldPlay) {
          setStatus('playing');
          statusRef.current = 'playing';
        }
        return;
      }

      const audio = audioRef.current;
      if (!audio) {
        setAudioFallback(true);
        if (shouldPlay) {
          setStatus('playing');
          statusRef.current = 'playing';
        }
        return;
      }

      audio.onended = null;
      audio.onerror = null;
      audio.onloadedmetadata = null;

      const resolvedUrl = new URL(scene.audioSrc, window.location.href).href;
      const isSameSrc = audio.src === resolvedUrl;

      const handleSceneEnded = () => {
        if (loadTokenRef.current !== myToken || statusRef.current !== 'playing') return;
        const currIdx = sceneIndexRef.current;
        const currDur = storyboard.scenes[currIdx]?.durationSec ?? 0;
        setSceneLocalSec(currDur);

        if (currIdx < storyboard.scenes.length - 1) {
          gapTimerRef.current = window.setTimeout(() => {
            if (loadTokenRef.current === myToken && statusRef.current === 'playing') {
              loadScene(currIdx + 1, 0, true);
            }
          }, SCENE_GAP_MS);
        } else {
          clearTimers();
          setStatus('ended');
          statusRef.current = 'ended';
          setWatched(true);
          onFinishedRef.current?.();
        }
      };

      const applySeek = () => {
        if (loadTokenRef.current !== myToken) return;
        const safeSeek =
          Number.isFinite(audio.duration) && audio.duration > 0
            ? Math.min(clampedOffset, Math.max(0, audio.duration - 0.05))
            : clampedOffset;
        try {
          audio.currentTime = safeSeek;
        } catch {
          // Ignore seek errors before buffer ready
        }
      };

      audio.onended = handleSceneEnded;
      audio.onerror = () => {
        if (loadTokenRef.current === myToken) {
          setAudioFallback(true);
          setAudioError('تعذّر تحميل ملف الصوت — أعد تحميل الصفحة أو تأكد من تشغيل التطبيق');
        }
      };

      audio.volume = 1;
      audio.playbackRate = speedRef.current;
      audio.muted = mutedRef.current;

      if (!isSameSrc) {
        audio.pause();
        audio.src = resolvedUrl;
        audio.load();
      }

      if (clampedOffset > 0.05 || isSameSrc) {
        if (audio.readyState >= 1) {
          applySeek();
        } else {
          audio.onloadedmetadata = () => {
            audio.onloadedmetadata = null;
            applySeek();
          };
        }
      }

      if (shouldPlay) {
        setAudioFallback(false);
        setAudioError(null);
        setStatus('playing');
        statusRef.current = 'playing';
        // Call audio.play() SYNCHRONOUSLY inside the user click gesture so Chromium never blocks sound
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch((err: unknown) => {
            if (loadTokenRef.current === myToken && statusRef.current === 'playing') {
              const name = err instanceof Error ? err.name : '';
              if (name === 'AbortError') return;
              setAudioFallback(true);
              setAudioError('المتصفح منع الصوت تلقائياً — اضغط تشغيل مرة أخرى');
            }
          });
        }
      } else {
        audio.pause();
      }
    },
    [storyboard, clearTimers]
  );

  // Reset and preload Scene 1 audio when switching sessions or unmounting
  useEffect(() => {
    clearTimers();
    stopAudioElement();
    setStatus('idle');
    statusRef.current = 'idle';
    setSceneIndex(0);
    sceneIndexRef.current = 0;
    setSceneLocalSec(0);
    setWatched(false);
    setAudioFallback(false);
    setAudioError(null);

    const firstSrc = storyboard?.scenes[0]?.audioSrc;
    if (firstSrc && audioRef.current) {
      const resolved = new URL(firstSrc, window.location.href).href;
      audioRef.current.src = resolved;
      audioRef.current.volume = 1;
      audioRef.current.load();
    }

    return () => {
      clearTimers();
      stopAudioElement();
    };
  }, [sessionId, storyboard, clearTimers, stopAudioElement]);

  // Keep live speed & mute synced to active audio element without restarting
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  // Smooth visual clock synchronized to <audio>.currentTime (or fallback clock if audio fails)
  useEffect(() => {
    if (status !== 'playing' || !storyboard) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      fallbackLastTickRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (statusRef.current !== 'playing') return;
      const currIdx = sceneIndexRef.current;
      const currScene = storyboard.scenes[currIdx];
      if (!currScene) return;

      const audio = audioRef.current;
      if (!audioFallback && audio && !audio.paused && !audio.ended) {
        const syncedSec = Math.min(currScene.durationSec, Math.max(0, audio.currentTime));
        setSceneLocalSec(syncedSec);
        fallbackLastTickRef.current = null;
      } else if (audioFallback) {
        if (fallbackLastTickRef.current === null) {
          fallbackLastTickRef.current = now;
        }
        const dt = ((now - fallbackLastTickRef.current) / 1000) * speedRef.current;
        fallbackLastTickRef.current = now;
        setSceneLocalSec((prev) => {
          const next = prev + dt;
          if (next >= currScene.durationSec) {
            if (currIdx < storyboard.scenes.length - 1) {
              window.setTimeout(() => {
                if (statusRef.current === 'playing') {
                  loadScene(currIdx + 1, 0, true);
                }
              }, SCENE_GAP_MS);
            } else {
              setStatus('ended');
              statusRef.current = 'ended';
              setWatched(true);
              onFinishedRef.current?.();
            }
            return currScene.durationSec;
          }
          return next;
        });
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [status, audioFallback, storyboard, loadScene]);

  if (!storyboard) return null;

  const totalDuration = sceneOffsets.total;
  const currentScene = storyboard.scenes[sceneIndex] || storyboard.scenes[0];
  const elapsedSec = Math.min(
    totalDuration,
    (sceneOffsets.starts[sceneIndex] ?? 0) + sceneLocalSec
  );
  const sceneRatio =
    currentScene.durationSec > 0
      ? Math.max(0, Math.min(1, sceneLocalSec / currentScene.durationSec))
      : 1;

  // --- Transport Controls ---
  const handlePlay = () => {
    if (status === 'playing') return;
    if (status === 'ended' || status === 'idle' || elapsedSec >= totalDuration - 0.05) {
      loadScene(0, 0, true);
      return;
    }
    // Resume from exact paused millisecond with fresh onended token
    loadScene(sceneIndex, sceneLocalSec, true);
  };

  const handlePause = () => {
    if (status !== 'playing') return;
    loadTokenRef.current += 1;
    clearTimers();
    if (audioRef.current) {
      audioRef.current.onloadedmetadata = null;
      audioRef.current.pause();
      if (Number.isFinite(audioRef.current.currentTime)) {
        setSceneLocalSec(Math.min(currentScene.durationSec, audioRef.current.currentTime));
      }
    }
    setStatus('paused');
    statusRef.current = 'paused';
  };

  const handleStop = () => {
    clearTimers();
    stopAudioElement();
    setStatus('idle');
    statusRef.current = 'idle';
    setSceneIndex(0);
    sceneIndexRef.current = 0;
    setSceneLocalSec(0);
  };

  const handleRestart = () => {
    loadScene(0, 0, true);
  };

  const handleStageToggle = () => {
    if (status === 'playing') {
      handlePause();
    } else {
      handlePlay();
    }
  };

  const handleScrub = (targetTotalSec: number) => {
    const clamped = Math.max(0, Math.min(totalDuration, targetTotalSec));
    let targetIdx = 0;
    let localOffset = 0;
    for (let i = 0; i < storyboard.scenes.length; i++) {
      const start = sceneOffsets.starts[i];
      const dur = storyboard.scenes[i].durationSec;
      if (clamped < start + dur || i === storyboard.scenes.length - 1) {
        targetIdx = i;
        localOffset = Math.max(0, Math.min(dur, clamped - start));
        break;
      }
    }
    const keepPlaying = status === 'playing';
    if (!keepPlaying && status !== 'paused') {
      setStatus('paused');
      statusRef.current = 'paused';
    }
    loadScene(targetIdx, localOffset, keepPlaying);
  };

  const jumpToScene = (idx: number) => {
    const keepPlaying = status === 'playing';
    if (!keepPlaying) {
      setStatus('paused');
      statusRef.current = 'paused';
    }
    loadScene(idx, 0, keepPlaying);
  };

  const cycleSpeed = () => {
    const idx = SPEEDS.indexOf(speed as (typeof SPEEDS)[number]);
    const next = SPEEDS[(idx + 1) % SPEEDS.length];
    setSpeed(next);
  };

  const formatClock = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  const showAllVisuals = status === 'idle' || status === 'ended';
  const codeLines = (currentScene.code || '').split('\n');
  const visibleCodeCount = showAllVisuals
    ? codeLines.length
    : Math.max(1, Math.ceil(codeLines.length * Math.min(1, sceneRatio * 1.55)));
  const activeCodeLineIdx = showAllVisuals
    ? -1
    : Math.min(codeLines.length - 1, Math.max(0, visibleCodeCount - 1));

  return (
    <div
      className="card"
      data-video-session={sessionId}
      data-video-status={status}
      style={{
        padding: 0,
        overflow: 'hidden',
        border: '1px solid #1e293b',
        background: '#0b1120',
        color: '#f8fafc',
      }}
    >
      {/* Real DOM Audio Element for reliable synchronous user-gesture playback */}
      <audio ref={audioRef} preload="auto" style={{ display: 'none' }} />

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <Film size={16} color={storyboard.accent} />
          <strong style={{ fontSize: 13.5 }} dir="auto">
            فيديو شرح السيشن {sessionId}: {storyboard.title}
          </strong>
          <span
            className="pill"
            style={{ background: `${storyboard.accent}28`, color: '#e2e8f0', fontSize: 11 }}
          >
            {formatClock(totalDuration)}
          </span>
          <span
            className="pill"
            style={{
              background: 'rgba(16, 185, 129, 0.16)',
              color: '#6ee7b7',
              fontSize: 11,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Languages size={11} /> بالعامية المصرية
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {status === 'playing' && !audioFallback && !muted && (
            <span
              className="pill"
              style={{ background: 'rgba(34, 197, 94, 0.18)', color: '#86efac', fontSize: 11 }}
            >
              🔊 صوت مصري شغال · Playing
            </span>
          )}
          {status === 'playing' && muted && (
            <span
              className="pill"
              style={{ background: 'rgba(148, 163, 184, 0.2)', color: '#cbd5e1', fontSize: 11 }}
            >
              🔇 شغال بدون صوت · Muted
            </span>
          )}
          {audioError && (
            <span
              className="pill"
              style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', fontSize: 11 }}
              title={audioError}
            >
              ⚠️ {audioError}
            </span>
          )}
          {status === 'paused' && (
            <span
              className="pill"
              style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fcd34d', fontSize: 11 }}
            >
              ⏸ موقوف مؤقتاً · Paused
            </span>
          )}
          {watched && (
            <span className="pill pill-green" style={{ fontSize: 11 }}>
              <CheckCircle2 size={12} /> تمت المشاهدة
            </span>
          )}
        </div>
      </div>

      {/* 16:9 Animated Cinema Stage */}
      <div
        onClick={handleStageToggle}
        role="button"
        tabIndex={0}
        aria-label={status === 'playing' ? 'Pause concept video' : 'Play concept video'}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            handleStageToggle();
          }
        }}
        style={{
          position: 'relative',
          minHeight: 285,
          padding: '22px 26px',
          background: `radial-gradient(circle at 85% 20%, ${storyboard.accent}35 0%, #0f172a 55%, #090d16 100%)`,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
          fontFamily: "'Segoe UI', Tahoma, Arial, sans-serif",
        }}
      >
        {/* Scene Header (RTL Arabic badge + Emoji) */}
        <div
          dir="rtl"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: '#93c5fd',
              background: 'rgba(30, 41, 59, 0.82)',
              padding: '4px 12px',
              borderRadius: 999,
              border: `1px solid ${storyboard.accent}60`,
            }}
          >
            {currentScene.label}
          </span>
          <span style={{ fontSize: 28 }}>{storyboard.emoji}</span>
        </div>

        {/* Animated Stage Content */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          <h2
            dir="rtl"
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.4,
            }}
          >
            {currentScene.headline}
          </h2>

          {currentScene.visualType !== 'code' && currentScene.bullets && (
            <div
              dir="rtl"
              style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 2 }}
            >
              {currentScene.bullets.map((b, idx) => {
                const revealThreshold = idx / currentScene.bullets!.length;
                const visible = showAllVisuals || sceneRatio >= revealThreshold * 0.65;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      background:
                        currentScene.visualType === 'tip'
                          ? 'rgba(245, 158, 11, 0.16)'
                          : 'rgba(30, 41, 59, 0.88)',
                      border:
                        currentScene.visualType === 'tip'
                          ? '1px solid rgba(251, 191, 36, 0.45)'
                          : `1px solid ${storyboard.accent}65`,
                      fontSize: 14,
                      fontWeight: 600,
                      color: currentScene.visualType === 'tip' ? '#fde68a' : '#f1f5f9',
                      opacity: visible ? 1 : 0.22,
                      transform: visible ? 'translateY(0)' : 'translateY(6px)',
                      transition: 'opacity 0.35s ease, transform 0.35s ease',
                      unicodeBidi: 'plaintext',
                    }}
                  >
                    {currentScene.visualType === 'tip' && (
                      <Sparkles
                        size={13}
                        style={{ marginLeft: 6, verticalAlign: 'middle' }}
                      />
                    )}
                    {b}
                  </div>
                );
              })}
            </div>
          )}

          {currentScene.visualType === 'code' && currentScene.code && (
            <div
              dir="ltr"
              className="grid-2"
              style={{ gap: 14, alignItems: 'stretch', textAlign: 'left' }}
            >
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
                  <span style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'monospace' }}>
                    demo.py
                  </span>
                  <span style={{ width: 28 }} />
                </div>
                <div
                  style={{
                    padding: '10px 12px',
                    fontFamily: 'Cascadia Code, Consolas, monospace',
                    fontSize: 13,
                    lineHeight: 1.6,
                    overflowX: 'auto',
                  }}
                >
                  {codeLines.map((ln, idx) => (
                    <div
                      key={idx}
                      style={{
                        opacity: idx < visibleCodeCount ? 1 : 0.16,
                        background:
                          idx === activeCodeLineIdx ? `${storyboard.accent}25` : 'transparent',
                        borderRadius: 4,
                        padding: '0 4px',
                        transition: 'opacity 0.3s ease, background 0.3s ease',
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
                <span
                  style={{
                    fontSize: 10.5,
                    color: '#64748b',
                    textTransform: 'uppercase',
                    marginBottom: 6,
                  }}
                >
                  Console Output (الناتج)
                </span>
                <pre
                  style={{
                    margin: 0,
                    whiteSpace: 'pre-wrap',
                    opacity: showAllVisuals || sceneRatio >= 0.52 ? 1 : 0.18,
                    transition: 'opacity 0.4s ease',
                  }}
                >
                  {currentScene.output || ''}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Subtitles / Closed Captions Bar (Everyday Egyptian Arabic) */}
        <div
          dir="rtl"
          style={{
            background: 'rgba(2, 6, 23, 0.84)',
            border: '1px solid rgba(148, 163, 184, 0.24)',
            borderRadius: 10,
            padding: '10px 14px',
            fontSize: 14,
            lineHeight: 1.65,
            color: '#f1f5f9',
            unicodeBidi: 'plaintext',
          }}
        >
          {currentScene.narration}
        </div>

        {/* Center Start Overlay when Idle */}
        {status === 'idle' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(2, 6, 23, 0.42)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePlay();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: storyboard.accent,
                color: '#ffffff',
                border: 'none',
                padding: '13px 24px',
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 15,
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              }}
            >
              <Play size={18} fill="#ffffff" /> ابدأ فيديو الشرح ({formatClock(totalDuration)})
            </button>
          </div>
        )}

        {/* Center Replay Overlay when Ended */}
        {status === 'ended' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(2, 6, 23, 0.46)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRestart();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: '#10b981',
                color: '#ffffff',
                border: 'none',
                padding: '12px 22px',
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 14.5,
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              }}
            >
              <RotateCcw size={17} /> خلّصت الفيديو! أعد المشاهدة
            </button>
          </div>
        )}
      </div>

      {/* Video Player Transport & Timeline Controls */}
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
        {/* 4-Scene Visual Progress Strip */}
        <div style={{ display: 'flex', gap: 4, width: '100%' }}>
          {storyboard.scenes.map((sc, idx) => {
            const segPct =
              idx < sceneIndex
                ? 100
                : idx > sceneIndex
                ? 0
                : status === 'ended'
                ? 100
                : Math.round(sceneRatio * 100);
            return (
              <div
                key={sc.label}
                onClick={() => jumpToScene(idx)}
                title={sc.label}
                style={{
                  flex: sc.durationSec,
                  height: 4,
                  borderRadius: 999,
                  background: '#1f2937',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: `${segPct}%`,
                    height: '100%',
                    background: storyboard.accent,
                    transition: 'width 0.1s linear',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Scrubbable Progress Slider */}
        <input
          type="range"
          aria-label="Video timeline"
          min={0}
          max={totalDuration}
          step={0.1}
          value={Number(elapsedSec.toFixed(1))}
          onChange={(e) => handleScrub(Number(e.target.value))}
          style={{ width: '100%', accentColor: storyboard.accent, cursor: 'pointer', margin: 0 }}
        />

        {/* Dedicated Start/Play, Pause, Stop, Restart, Mute, Speed & Scene Jump Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            {/* START / PLAY BUTTON */}
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handlePlay}
              disabled={status === 'playing'}
              title={status === 'paused' ? 'Resume playback' : 'Start playing video'}
              style={{
                opacity: status === 'playing' ? 0.55 : 1,
                cursor: status === 'playing' ? 'default' : 'pointer',
              }}
            >
              <Play size={14} />
              {status === 'idle'
                ? 'Start · ابدأ'
                : status === 'ended'
                ? 'Replay · إعادة'
                : 'Play · تشغيل'}
            </button>

            {/* PAUSE BUTTON */}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handlePause}
              disabled={status !== 'playing'}
              title="Pause video at current moment"
              style={{
                background: status === 'playing' ? '#f59e0b22' : '#1e293b',
                color: status === 'playing' ? '#fde68a' : '#64748b',
                borderColor: status === 'playing' ? '#f59e0b80' : '#334155',
                cursor: status === 'playing' ? 'pointer' : 'not-allowed',
              }}
            >
              <Pause size={14} /> Pause · إيقاف مؤقت
            </button>

            {/* STOP BUTTON */}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleStop}
              disabled={status === 'idle' && elapsedSec === 0}
              title="Stop video and reset to beginning"
              style={{
                background: status !== 'idle' ? '#ef444422' : '#1e293b',
                color: status !== 'idle' ? '#fca5a5' : '#64748b',
                borderColor: status !== 'idle' ? '#ef444480' : '#334155',
                cursor: status !== 'idle' ? 'pointer' : 'not-allowed',
              }}
            >
              <Square size={13} fill={status !== 'idle' ? '#fca5a5' : 'none'} /> Stop · إيقاف
            </button>

            {/* RESTART BUTTON */}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ background: '#1e293b', color: '#e2e8f0', borderColor: '#334155' }}
              onClick={handleRestart}
              title="Restart video from 0:00"
            >
              <RotateCcw size={13} />
            </button>

            {/* MUTE / VOICE BUTTON */}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ background: '#1e293b', color: '#e2e8f0', borderColor: '#334155' }}
              onClick={() => setMuted((m) => !m)}
              title={muted ? 'Unmute Egyptian voiceover' : 'Mute voiceover'}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {muted ? 'صامت' : 'صوت'}
            </button>

            {/* SPEED BUTTON */}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ background: '#1e293b', color: '#cbd5e1', borderColor: '#334155' }}
              onClick={cycleSpeed}
              title="Change playback speed"
            >
              {speed}x
            </button>

            {/* CLOCK */}
            <span style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace' }}>
              {formatClock(elapsedSec)} / {formatClock(totalDuration)}
            </span>
          </div>

          {/* Scene Jump Pills */}
          <div dir="rtl" style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {storyboard.scenes.map((sc, idx) => (
              <button
                type="button"
                key={sc.label}
                onClick={() => jumpToScene(idx)}
                style={{
                  padding: '4px 10px',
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
