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
  Music,
  Mic,
  Upload,
  Trash2,
} from 'lucide-react';
import { AUDIO_ASSET_VERSION, SESSION_VIDEOS } from '../data/videoStoryboards';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';

function withAudioVersion(src: string): string {
  if (!src || src.startsWith('blob:') || src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  return src.includes('?') ? `${src}&v=${AUDIO_ASSET_VERSION}` : `${src}?v=${AUDIO_ASSET_VERSION}`;
}

interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
  isHighlight?: boolean;
}

const STUDIO_API_BASE = 'http://127.0.0.1:4205';

function isEnglishToken(tok: string): boolean {
  const clean = tok.replace(/^[،,!؟?.:"'«»()[\]{}]+|[،,!؟?.:"'«»()[\]{}]+$/g, '');
  return Boolean(clean && /[A-Za-z]/.test(clean) && !/[\u0600-\u06FF]/.test(clean));
}

const ENGLISH_PILL_STYLE: React.CSSProperties = {
  display: 'inline-block',
  unicodeBidi: 'isolate',
  fontFamily: "'Cascadia Code', Consolas, monospace",
  background: 'rgba(56, 189, 248, 0.2)',
  border: '1px solid rgba(125, 211, 252, 0.45)',
  color: '#bae6fd',
  padding: '0 6px',
  borderRadius: 6,
  fontSize: '0.88em',
  fontWeight: 700,
  margin: '0 3px',
};

// Smart bilingual tokenizer: preserves quoted English/code expressions (e.g. sep=" - ", end=" ", "Hello", Session 1)
// as single LTR monospace pills and separates glued Arabic prefixes (e.g. فـPython -> فـ + [Python]).
function splitBilingualSegments(text: string): Array<{ text: string; isEn: boolean }> {
  const segments: Array<{ text: string; isEn: boolean }> = [];
  // Matches:
  // 1) Quoted strings or key="val" expressions: sep=" - ", end=" ", "Hello"
  // 2) Multi-word English code/phrases + numbers: Session 1, Coding Adventure 1, print(), if/else, foo_bar(1, 2)
  const enRegex =
    /(?:[A-Za-z_][A-Za-z0-9_]*=(?:"[^"]*"|'[^']*')|"[^"\u0600-\u06FF]+"|'[^'\u0600-\u06FF]+'|(?<![\u0600-\u06FF])(?:[A-Za-z_][A-Za-z0-9_./:+*%-]*(?:\([^)\u0600-\u06FF]*\))?(?:\s+(?:[A-Za-z_][A-Za-z0-9_./:+*%-]*(?:\([^)\u0600-\u06FF]*\))?|\d+(?:\.\d+)?))*)|(?<=ـ)[A-Za-z_][A-Za-z0-9_./:+*%-]*(?:\([^)\u0600-\u06FF]*\))?)/g;

  let lastIdx = 0;
  for (const m of text.matchAll(enRegex)) {
    const start = m.index ?? 0;
    const raw = m[0];
    if (start > lastIdx) {
      segments.push({ text: text.slice(lastIdx, start), isEn: false });
    }
    // Trim trailing punctuation (like ! . ,) outside the pill if not part of a quoted string
    let enText = raw;
    let trailing = '';
    if (!enText.endsWith('"') && !enText.endsWith("'") && !enText.endsWith(')')) {
      const trailMatch = enText.match(/([.,!?:;]+)$/);
      if (trailMatch) {
        trailing = trailMatch[1];
        enText = enText.slice(0, -trailing.length);
      }
    }
    if (enText) segments.push({ text: enText, isEn: true });
    if (trailing) segments.push({ text: trailing, isEn: false });
    lastIdx = start + raw.length;
  }
  if (lastIdx < text.length) {
    segments.push({ text: text.slice(lastIdx), isEn: false });
  }
  return segments;
}

// Built-in browser Web Audio fallback voice clarifier (high-pass rumble cut + 3.2kHz vocal clarity + compressor)
async function clarifyAudioInBrowser(blob: Blob): Promise<{ url: string; durationSec: number }> {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  const arr = await blob.arrayBuffer();
  const decoded = await ctx.decodeAudioData(arr);
  const offline = new OfflineAudioContext(1, decoded.length, decoded.sampleRate);
  const src = offline.createBufferSource();
  src.buffer = decoded;

  const hp = offline.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 85;

  const mudCut = offline.createBiquadFilter();
  mudCut.type = 'peaking';
  mudCut.frequency.value = 280;
  mudCut.Q.value = 1.2;
  mudCut.gain.value = -2.5;

  const clarity = offline.createBiquadFilter();
  clarity.type = 'peaking';
  clarity.frequency.value = 3200;
  clarity.Q.value = 1.2;
  clarity.gain.value = 3.5;

  const comp = offline.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 3.5;
  comp.attack.value = 0.012;
  comp.release.value = 0.14;

  src.connect(hp);
  hp.connect(mudCut);
  mudCut.connect(clarity);
  clarity.connect(comp);
  comp.connect(offline.destination);
  src.start(0);

  const rendered = await offline.startRendering();
  await ctx.close();

  // Peak-normalize and encode to WAV
  const ch = rendered.getChannelData(0);
  let maxPeak = 0.01;
  for (let i = 0; i < ch.length; i++) maxPeak = Math.max(maxPeak, Math.abs(ch[i]));
  const gain = Math.min(3.5, 0.9 / maxPeak);
  const pcm = new Int16Array(ch.length);
  for (let i = 0; i < ch.length; i++) {
    const v = Math.max(-1, Math.min(1, ch[i] * gain));
    pcm[i] = v < 0 ? v * 32768 : v * 32767;
  }
  const wav = new ArrayBuffer(44 + pcm.byteLength);
  const dv = new DataView(wav);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) dv.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  dv.setUint32(4, 36 + pcm.byteLength, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, rendered.sampleRate, true);
  dv.setUint32(28, rendered.sampleRate * 2, true);
  dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true);
  writeStr(36, 'data');
  dv.setUint32(40, pcm.byteLength, true);
  new Uint8Array(wav, 44).set(new Uint8Array(pcm.buffer));

  const outBlob = new Blob([wav], { type: 'audio/wav' });
  return { url: URL.createObjectURL(outBlob), durationSec: Number(rendered.duration.toFixed(2)) };
}

function renderBilingualText(text: string): React.ReactNode {
  return splitBilingualSegments(text.trim()).map((seg, i) => {
    if (!seg.isEn) {
      return <React.Fragment key={i}>{seg.text}</React.Fragment>;
    }
    return (
      <span key={i} dir="ltr" style={ENGLISH_PILL_STYLE}>
        {seg.text}
      </span>
    );
  });
}

let cachedWordTimings: Record<string, WordTiming[]> | null = null;
let timingsPromise: Promise<Record<string, WordTiming[]>> | null = null;

function loadWordTimings(): Promise<Record<string, WordTiming[]>> {
  if (cachedWordTimings) return Promise.resolve(cachedWordTimings);
  if (!timingsPromise) {
    timingsPromise = fetch(`./video-audio/word-timings.json?v=${AUDIO_ASSET_VERSION}`, {
      cache: 'no-store',
    })
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        cachedWordTimings = data || {};
        return cachedWordTimings!;
      })
      .catch(() => {
        cachedWordTimings = {};
        return {};
      });
  }
  return timingsPromise;
}

interface ConceptVideoPlayerProps {
  sessionId: number;
  isAdmin?: boolean;
  onFinished?: () => void;
}

type PlayerStatus = 'idle' | 'playing' | 'paused' | 'ended';

const SPEEDS = [0.75, 1, 1.25, 1.5] as const;
const SCENE_GAP_MS = 350;

export const ConceptVideoPlayer: React.FC<ConceptVideoPlayerProps> = ({
  sessionId,
  isAdmin = false,
  onFinished,
}) => {
  const storyboard = SESSION_VIDEOS[sessionId];

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [sceneIndex, setSceneIndex] = useState<number>(0);
  const [sceneLocalSec, setSceneLocalSec] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(false);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [watched, setWatched] = useState<boolean>(false);
  const [audioFallback, setAudioFallback] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [wordTimingsMap, setWordTimingsMap] = useState<Record<string, WordTiming[]>>(
    cachedWordTimings || {}
  );
  // Admin custom clarified voice recordings per scene (`${sessionId}-${sceneIndex}`)
  const [adminRecordings, setAdminRecordings] = useState<
    Record<string, { url: string; durationSec: number; mode: string; words?: WordTiming[] }>
  >({});
  const [isRecordingAdmin, setIsRecordingAdmin] = useState<boolean>(false);
  const [recordingSec, setRecordingSec] = useState<number>(0);
  const [clarifyingAdmin, setClarifyingAdmin] = useState<boolean>(false);
  const [clarifyPreset, setClarifyPreset] = useState<'studio' | 'podcast' | 'noisy-room' | 'light'>('studio');
  const [adminRecToast, setAdminRecToast] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null);
  const expectedAudioUrlRef = useRef<string>('');
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const recChunksRef = useRef<Blob[]>([]);
  const recTimerRef = useRef<number | null>(null);
  const adminRecordingsRef = useRef(adminRecordings);
  adminRecordingsRef.current = adminRecordings;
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

  const clearGapTimer = useCallback(() => {
    if (gapTimerRef.current !== null) {
      window.clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
    fallbackLastTickRef.current = null;
  }, []);

  const clearTimers = useCallback(() => {
    clearGapTimer();
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, [clearGapTimer]);

  useEffect(() => {
    loadWordTimings().then((data) => {
      if (Object.keys(data).length > 0) setWordTimingsMap(data);
    });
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
    if (musicRef.current) {
      musicRef.current.pause();
      if (musicRef.current.readyState >= 1 && musicRef.current.currentTime > 0.05) {
        try {
          musicRef.current.currentTime = 0;
        } catch {
          // Ignore
        }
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

      if (shouldPlay) {
        clearGapTimer();
      } else {
        clearTimers();
      }
      setSceneIndex(clampedIdx);
      sceneIndexRef.current = clampedIdx;
      setSceneLocalSec(clampedOffset);

      // Preload next scene audio in a persistent ref so transitions into Parts 2, 3, and 4 start instantly
      const nextScene = storyboard.scenes[clampedIdx + 1];
      if (nextScene?.audioSrc) {
        const nextCustom = adminRecordingsRef.current[`${storyboard.sessionId}-${clampedIdx + 1}`];
        const nextRawSrc = nextCustom?.url || withAudioVersion(nextScene.audioSrc);
        const nextResolved =
          nextRawSrc.startsWith('blob:') || nextRawSrc.startsWith('http')
            ? nextRawSrc
            : new URL(nextRawSrc, window.location.href).href;
        if (!preloadAudioRef.current) {
          preloadAudioRef.current = new Audio();
        }
        if (preloadAudioRef.current.src !== nextResolved) {
          preloadAudioRef.current.preload = 'auto';
          preloadAudioRef.current.src = nextResolved;
          preloadAudioRef.current.load();
        }
      }

      const customRec = adminRecordingsRef.current[`${storyboard.sessionId}-${clampedIdx}`];
      const effectiveAudioSrc = customRec?.url || (scene.audioSrc ? withAudioVersion(scene.audioSrc) : undefined);

      if (!effectiveAudioSrc) {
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

      const resolvedUrl = effectiveAudioSrc.startsWith('blob:') || effectiveAudioSrc.startsWith('http')
        ? effectiveAudioSrc
        : new URL(effectiveAudioSrc, window.location.href).href;
      const isSameSrc = audio.src === resolvedUrl;
      expectedAudioUrlRef.current = resolvedUrl;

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
        if (Math.abs(audio.currentTime - safeSeek) <= 0.08 && !(safeSeek === 0 && audio.currentTime > 0.02)) {
          return;
        }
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

      if (clampedOffset > 0.05 || (isSameSrc && Math.abs(audio.currentTime - clampedOffset) > 0.08) || (isSameSrc && clampedOffset === 0 && audio.currentTime > 0.02)) {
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
    [storyboard, clearGapTimer, clearTimers]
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
      const resolved = new URL(withAudioVersion(firstSrc), window.location.href).href;
      expectedAudioUrlRef.current = resolved;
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
    if (musicRef.current) {
      musicRef.current.muted = muted || !musicEnabled;
    }
  }, [muted, musicEnabled]);

  // Keep ducked ambient background music synced with speech status
  useEffect(() => {
    const music = musicRef.current;
    if (!music) return;
    music.muted = muted || !musicEnabled;
    if (status === 'playing' && musicEnabled && !muted) {
      // Automatically duck music low (0.08) during Egyptian voiceover speech
      music.volume = 0.08;
      music.play().catch(() => {});
    } else {
      music.pause();
    }
  }, [status, musicEnabled, muted]);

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
      if (
        !audioFallback &&
        audio &&
        audio.src === expectedAudioUrlRef.current &&
        audio.readyState >= 2 &&
        !audio.seeking &&
        !audio.paused &&
        !audio.ended
      ) {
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
              if (gapTimerRef.current === null) {
                gapTimerRef.current = window.setTimeout(() => {
                  gapTimerRef.current = null;
                  if (statusRef.current === 'playing') {
                    loadScene(currIdx + 1, 0, true);
                  }
                }, SCENE_GAP_MS);
              }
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
  }, [status, sceneIndex, audioFallback, storyboard, loadScene]);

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
    // If paused during the inter-scene gap at the very end of a non-final scene, advance cleanly to the next scene
    if (sceneLocalSec >= currentScene.durationSec - 0.08 && sceneIndex < storyboard.scenes.length - 1) {
      loadScene(sceneIndex + 1, 0, true);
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
      if (
        audioRef.current.src === expectedAudioUrlRef.current &&
        Number.isFinite(audioRef.current.currentTime)
      ) {
        setSceneLocalSec(Math.min(currentScene.durationSec, audioRef.current.currentTime));
      }
    }
    if (musicRef.current) {
      musicRef.current.pause();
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
    const firstSrc = storyboard.scenes[0]?.audioSrc;
    if (firstSrc && audioRef.current) {
      const customRec = adminRecordingsRef.current[`${storyboard.sessionId}-0`];
      const rawSrc = customRec?.url || withAudioVersion(firstSrc);
      const resolved =
        rawSrc.startsWith('blob:') || rawSrc.startsWith('http')
          ? rawSrc
          : new URL(rawSrc, window.location.href).href;
      expectedAudioUrlRef.current = resolved;
      if (audioRef.current.src !== resolved) {
        audioRef.current.src = resolved;
        audioRef.current.load();
      } else {
        try {
          audioRef.current.currentTime = 0;
        } catch {
          // Ignore
        }
      }
    }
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

  // --- Shared Admin Voice Clarification & Permanent Save (Mic OR Uploaded Audio File) ---
  const processAdminVoiceInput = async (targetSceneIdx: number, blob: Blob, fileName: string) => {
    const targetKey = `${sessionId}-${targetSceneIdx}`;
    const caption = storyboard.scenes[targetSceneIdx]?.narration || '';
    setClarifyingAdmin(true);
    try {
      const form = new FormData();
      form.append('audio', blob, fileName);
      form.append('captionText', caption);
      form.append('preset', clarifyPreset);
      form.append('ca1SessionId', String(sessionId));
      form.append('ca1SceneIdx', String(targetSceneIdx));
      form.append('autoSaveToCa1', 'true');

      const resp = await fetch(`${STUDIO_API_BASE}/api/voice-record/enhance`, {
        method: 'POST',
        body: form,
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data.ok && data.clarifiedAudioUrl) {
          const fullUrl = `${STUDIO_API_BASE}${data.clarifiedAudioUrl}`;
          setAdminRecordings((prev) => ({
            ...prev,
            [targetKey]: {
              url: fullUrl,
              durationSec: data.durationSec,
              mode: data.savedToCa1 ? `Saved (${clarifyPreset})` : `FFmpeg ${clarifyPreset}`,
              words: data.words,
            },
          }));
          setAdminRecToast(
            data.savedToCa1
              ? `✅ تم تحسين وحفظ صوتك نهائياً في المشروع (${(data.appliedFilters || []).length} فلاتر نقاء)`
              : `✨ تم تحسين صوتك تلقائياً (${(data.appliedFilters || []).length} فلاتر نقاء)`
          );
          return;
        }
      }
      throw new Error('Studio API offline');
    } catch {
      const browserClarified = await clarifyAudioInBrowser(blob);
      setAdminRecordings((prev) => ({
        ...prev,
        [targetKey]: {
          url: browserClarified.url,
          durationSec: browserClarified.durationSec,
          mode: 'Browser Auto-Clarity',
        },
      }));
      setAdminRecToast('✨ تم تحسين صوتك تلقائياً (عزل تشويش + توضيح الصوت + توازن)');
    } finally {
      setClarifyingAdmin(false);
    }
  };

  const handleUploadAdminVoiceFile = async (file: File) => {
    if (!file || file.size < 200) return;
    handlePause();
    setAdminRecToast(null);
    await processAdminVoiceInput(sceneIndex, file, file.name);
  };

  // --- Admin Voice Recording + Automatic Studio Clarification ---
  const handleStartAdminVoiceRecord = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setAdminRecToast('المتصفح مش بيدعم تسجيل الميكروفون');
      return;
    }
    handlePause();
    setAdminRecToast(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm';
      const mr = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 128000 });
      recChunksRef.current = [];
      const targetSceneIdx = sceneIndex;

      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) recChunksRef.current.push(ev.data);
      };
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recTimerRef.current !== null) {
          window.clearInterval(recTimerRef.current);
          recTimerRef.current = null;
        }
        setIsRecordingAdmin(false);
        const blob = new Blob(recChunksRef.current, { type: mimeType });
        if (blob.size < 400) return;
        await processAdminVoiceInput(targetSceneIdx, blob, `ca1-s${sessionId}-sc${targetSceneIdx}.webm`);
      };

      mediaRecRef.current = mr;
      setIsRecordingAdmin(true);
      setRecordingSec(0);
      recTimerRef.current = window.setInterval(() => setRecordingSec((s) => s + 1), 1000);
      mr.start(150);
    } catch (err) {
      setAdminRecToast(`فشل فتح الميكروفون: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleStopAdminVoiceRecord = () => {
    if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') {
      mediaRecRef.current.stop();
    }
  };

  const handleClearAdminSceneVoice = async () => {
    const key = `${sessionId}-${sceneIndex}`;
    try {
      await fetch(`${STUDIO_API_BASE}/api/ca1/revert-scene`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, sceneIdx: sceneIndex }),
      });
    } catch {
      // Offline fallback: clear local override
    }
    setAdminRecordings((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setAdminRecToast('رجعنا لصوت الذكاء الاصطناعي المصري');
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
      {/* Real DOM Audio Elements for synchronous Egyptian voiceover & ducked background music */}
      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (
            statusRef.current === 'playing' &&
            !audioFallback &&
            el.src === expectedAudioUrlRef.current &&
            el.readyState >= 2 &&
            !el.seeking &&
            !el.paused &&
            !el.ended
          ) {
            const currScene = storyboard.scenes[sceneIndexRef.current];
            if (currScene) {
              setSceneLocalSec(Math.min(currScene.durationSec, Math.max(0, el.currentTime)));
            }
          }
        }}
        style={{ display: 'none' }}
      />
      <audio ref={musicRef} src="./video-audio/bg-music.mp3" loop preload="none" style={{ display: 'none' }} />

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
          <strong style={{ fontSize: 13.5 }} dir="rtl">
            {renderBilingualText(`فيديو شرح Session ${sessionId}: ${storyboard.title}`)}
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
            <Languages size={11} /> بالعامية المصرية · صوت حماسي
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
          fontFamily: "'Cairo', 'Segoe UI', Tahoma, Arial, sans-serif",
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
              lineHeight: 1.45,
            }}
          >
            {renderBilingualText(currentScene.headline)}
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
                    {renderBilingualText(b)}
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

        {/* Animated Bold Cairo RTL Captions (Word-Highlighted in Real Time) */}
        <div
          dir="rtl"
          style={{
            background: 'rgba(2, 6, 23, 0.88)',
            border: `1.5px solid ${storyboard.accent}55`,
            borderRadius: 12,
            padding: '11px 16px',
            fontSize: 15.5,
            fontWeight: 700,
            lineHeight: 1.8,
            color: '#f1f5f9',
            fontFamily: "'Cairo', 'Segoe UI', Tahoma, sans-serif",
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px 6px',
            alignItems: 'center',
          }}
        >
          {(() => {
            const customSceneRec = adminRecordings[`${sessionId}-${sceneIndex}`];
            const timings =
              customSceneRec?.words ||
              (currentScene.audioSrc ? wordTimingsMap[currentScene.audioSrc] : undefined);
            if (!timings || timings.length === 0 || status === 'idle') {
              return <>{renderBilingualText(currentScene.narration)}</>;
            }
            // Compensate ~35ms browser audio output buffer latency with exact non-overlapping boundaries
            const syncedMs = sceneLocalSec * 1000 + 35;
            let activeIdx = -1;
            let pastUpTo = -1;

            for (let i = 0; i < timings.length; i++) {
              const w = timings[i];
              if (syncedMs >= w.startMs && syncedMs < w.endMs) {
                activeIdx = i;
                pastUpTo = i - 1;
                break;
              }
              if (syncedMs >= w.endMs) {
                pastUpTo = i;
                const next = timings[i + 1];
                // Bridge tiny intra-clause consonant gaps (<110ms), stay clean during real acoustic pauses
                if (next && syncedMs < next.startMs && next.startMs - w.endMs < 110) {
                  activeIdx = i;
                  pastUpTo = i - 1;
                  break;
                }
              } else {
                break;
              }
            }

            return timings.map((w, i) => {
              const isCurrent = (status === 'playing' || status === 'paused') && i === activeIdx;
              const isPast = status === 'ended' || i <= pastUpTo;
              const isEn = isEnglishToken(w.word);
              const hasMixedArabicEn = !isEn && /[A-Za-z]/.test(w.word) && /[\u0600-\u06FF]/.test(w.word);
              return (
                <span
                  key={i}
                  dir={isEn ? 'ltr' : 'rtl'}
                  style={{
                    display: 'inline-block',
                    padding: isCurrent ? '0 8px' : isEn ? '0 7px' : '0 2px',
                    borderRadius: 7,
                    border:
                      isEn && !isCurrent
                        ? '1px solid rgba(125, 211, 252, 0.5)'
                        : '1px solid transparent',
                    fontFamily: isEn
                      ? "'Cascadia Code', Consolas, monospace"
                      : "'Cairo', 'Segoe UI', Tahoma, sans-serif",
                    fontSize: isEn ? 14 : 15.5,
                    fontWeight: isCurrent || w.isHighlight || isEn ? 900 : 700,
                    color: isCurrent
                      ? '#090d16'
                      : isEn
                      ? '#bae6fd'
                      : w.isHighlight
                      ? '#fde047'
                      : isPast
                      ? '#ffffff'
                      : '#94a3b8',
                    background: isCurrent
                      ? '#facc15'
                      : isEn
                      ? 'rgba(56, 189, 248, 0.22)'
                      : w.isHighlight
                      ? `${storyboard.accent}30`
                      : 'transparent',
                    transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                    transition: 'background 0.04s ease-out, color 0.04s ease-out, transform 0.04s ease-out',
                    unicodeBidi: 'isolate',
                  }}
                >
                  {hasMixedArabicEn && !isCurrent ? renderBilingualText(w.word) : w.word}
                </span>
              );
            });
          })()}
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

            {/* BACKGROUND MUSIC TOGGLE */}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{
                background: musicEnabled ? 'rgba(59,130,246,0.22)' : '#1e293b',
                color: musicEnabled ? '#93c5fd' : '#64748b',
                borderColor: musicEnabled ? '#3b82f680' : '#334155',
              }}
              onClick={() => setMusicEnabled((v) => !v)}
              title={musicEnabled ? 'Disable ducked background music' : 'Enable ducked background music'}
            >
              <Music size={13} /> {musicEnabled ? 'موسيقى' : 'بدون موسيقى'}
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
                {sc.label} {adminRecordings[`${sessionId}-${idx}`] ? '🎙️' : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Admin / Tutor Built-In Voice Recording & Auto Clarification Bar */}
        {isAdmin && (
          <div
            style={{
              marginTop: 4,
              paddingTop: 8,
              borderTop: '1px solid #1f2937',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
              fontSize: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="pill" style={{ background: 'rgba(16,185,129,0.16)', color: '#6ee7b7', fontSize: 11 }}>
                🎙️ Admin Voice Studio ({currentScene.label})
              </span>
              {isRecordingAdmin ? (
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: '#ef4444', color: '#fff', border: 'none' }}
                  onClick={handleStopAdminVoiceRecord}
                >
                  <Square size={12} fill="#fff" /> Stop & Auto-Clarify ({recordingSec}s)
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={clarifyingAdmin}
                  style={{ background: '#059669', color: '#fff', border: 'none' }}
                  onClick={handleStartAdminVoiceRecord}
                >
                  <Mic size={13} />
                  {clarifyingAdmin
                    ? 'Clarifying Voice...'
                    : adminRecordings[`${sessionId}-${sceneIndex}`]
                    ? 'Re-Record Scene (سجّل تاني)'
                    : 'Record My Voice (سجّل بصوتك)'}
                </button>
              )}

              <label
                className="btn btn-sm"
                style={{
                  background: '#2563eb',
                  color: '#fff',
                  border: 'none',
                  cursor: isRecordingAdmin || clarifyingAdmin ? 'not-allowed' : 'pointer',
                  opacity: isRecordingAdmin || clarifyingAdmin ? 0.55 : 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  margin: 0,
                }}
                title="Upload a pre-recorded voice file (MP3, WAV, M4A, OGG, WebM, MP4) + automatic voice clarification"
              >
                <Upload size={13} />
                {clarifyingAdmin ? 'Processing...' : 'Upload Voice (رفع صوت)'}
                <input
                  type="file"
                  accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.opus,.webm,.flac,.mp4"
                  style={{ display: 'none' }}
                  disabled={isRecordingAdmin || clarifyingAdmin}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (f) handleUploadAdminVoiceFile(f);
                  }}
                />
              </label>

              <select
                value={clarifyPreset}
                onChange={(e) =>
                  setClarifyPreset(e.target.value as 'studio' | 'podcast' | 'noisy-room' | 'light')
                }
                style={{
                  background: '#1e293b',
                  color: '#e2e8f0',
                  border: '1px solid #334155',
                  borderRadius: 7,
                  padding: '4px 8px',
                  fontSize: 11.5,
                }}
                title="Automatic Voice Clarification Preset"
              >
                <option value="studio">✨ Auto Clarity: Studio Broadcast</option>
                <option value="podcast">🎙️ Auto Clarity: Warm Podcast</option>
                <option value="noisy-room">🔇 Auto Clarity: Noisy Room Cut</option>
                <option value="light">🌿 Auto Clarity: Light Polish</option>
              </select>

              {adminRecordings[`${sessionId}-${sceneIndex}`] && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ background: '#1e293b', color: '#fca5a5', borderColor: '#334155' }}
                  onClick={handleClearAdminSceneVoice}
                >
                  <Trash2 size={12} /> Back to AI Voice
                </button>
              )}
            </div>

            {adminRecToast && (
              <span dir="rtl" style={{ color: '#6ee7b7', fontWeight: 600 }}>
                {adminRecToast}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
