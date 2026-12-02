import raw from './data/timeline.json';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
/** Jeda sebelum suara narator mulai di setiap scene (detik). */
export const LEAD = 0.8;
export const TAIL = 0.6;

export const sec = (s: number) => Math.round(s * FPS);

export type NarratorKey = 'syifa' | 'daffa' | 'abyan';
export type Narrator = {
  name: string;
  label: string;
  voice: string;
  pitch: string;
  rateOffset: number;
  color: string;
};
export const NARRATORS = raw.narrators as Record<NarratorKey, Narrator>;

export type SceneInfo = {
  id: string;
  index: number;
  narrator: NarratorKey;
  from: number; // frame global
  frames: number;
  seconds: number;
};

let acc = 0;
export const SCENES: SceneInfo[] = raw.scenes.map((s, index) => {
  const from = acc;
  const frames = sec(s.duration);
  acc += frames;
  return {id: s.id, index, narrator: s.narrator as NarratorKey, from, frames, seconds: s.duration};
});

export const TOTAL_FRAMES = acc;

if (TOTAL_FRAMES !== sec(420)) {
  throw new Error(
    `Total durasi harus tepat 420 detik (12600 frame), sekarang ${TOTAL_FRAMES / FPS} detik. Cek src/data/timeline.json`,
  );
}
