import { SESSION_VIDEOS_PART_1 } from './videoStoryboardsPart1';
import { SESSION_VIDEOS_PART_2 } from './videoStoryboardsPart2';

export interface VideoScene {
  label: string;
  headline: string;
  narration: string;
  visualType: 'hook' | 'diagram' | 'code' | 'tip';
  durationSec: number;
  audioSrc?: string;
  bullets?: string[];
  code?: string;
  output?: string;
}

export interface SessionVideoStoryboard {
  sessionId: number;
  title: string;
  accent: string;
  emoji: string;
  scenes: VideoScene[];
}

export const AUDIO_ASSET_VERSION = 'v3-andrew-aligned-20261230';

export const SESSION_VIDEOS: Record<number, SessionVideoStoryboard> = {
  ...SESSION_VIDEOS_PART_1,
  ...SESSION_VIDEOS_PART_2,
};
