import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {C, FONT} from './theme';
import {FPS, LEAD, NARRATORS, SCENES, SceneInfo, TOTAL_FRAMES, sec} from './timeline';

/* ------------------------------------------------------------------ */
/* Helper waktu                                                        */
/* ------------------------------------------------------------------ */
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Waktu lokal scene dalam detik. */
export const useT = () => useCurrentFrame() / FPS;
export const prog = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const between = (t: number, a: number, b: number) => t >= a && t < b;
/** Perkiraan lebar teks (Baloo 2, tebal). */
export const tw = (s: string, size: number) =>
  [...s].reduce((a, ch) => a + (ch === ' ' ? 0.3 : /[A-Z0-9]/.test(ch) ? 0.7 : 0.54), 0) * size;

/** Garis tepi khas hand-drawn. */
export const ST = {
  stroke: C.ink,
  strokeWidth: 5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

export type Sfx = {at: number; name: 'pop' | 'whoosh' | 'ding' | 'tick' | 'sparkle'; vol?: number};

/* ------------------------------------------------------------------ */
/* Teks & plate                                                        */
/* ------------------------------------------------------------------ */
export const Txt: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  stroke?: string;
  rot?: number;
  children: React.ReactNode;
}> = ({x, y, size = 40, color = C.ink, weight = 800, anchor = 'middle', stroke, rot = 0, children}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={weight}
    fill={color}
    textAnchor={anchor}
    fontFamily={FONT}
    dominantBaseline="central"
    transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
    style={
      stroke
        ? {paintOrder: 'stroke', stroke, strokeWidth: size * 0.18, strokeLinejoin: 'round'}
        : undefined
    }
  >
    {children}
  </text>
);

/** Kotak teks bergaya sticker (judul, istilah penting, chip). */
export const Plate: React.FC<{
  x: number;
  y: number;
  lines: string[];
  sub?: string[];
  size?: number;
  bg?: string;
  fg?: string;
  subFg?: string;
}> = ({x, y, lines, sub = [], size = 48, bg = C.yellow, fg = C.ink, subFg = C.ink}) => {
  const ss = size * 0.58;
  const w = Math.max(...lines.map((l) => tw(l, size)), ...sub.map((l) => tw(l, ss)), 40) + size * 1.1;
  const h = lines.length * size * 1.15 + sub.length * ss * 1.25 + size * 0.55;
  const top = y - h / 2;
  return (
    <g>
      <rect x={x - w / 2 + 7} y={top + 9} width={w} height={h} rx={size * 0.4} fill={C.ink} opacity={0.85} />
      <rect x={x - w / 2} y={top} width={w} height={h} rx={size * 0.4} fill={bg} {...ST} />
      {lines.map((l, i) => (
        <Txt key={i} x={x} y={top + size * 0.28 + size * 0.58 + i * size * 1.15} size={size} color={fg}>
          {l}
        </Txt>
      ))}
      {sub.map((l, i) => (
        <Txt
          key={i}
          x={x}
          y={top + size * 0.28 + lines.length * size * 1.15 + ss * 0.62 + i * ss * 1.25}
          size={ss}
          color={subFg}
          weight={600}
        >
          {l}
        </Txt>
      ))}
    </g>
  );
};

/** Plate satu baris tanpa animasi masuk (untuk posisi yang bergerak). */
export const Tag: React.FC<{x: number; y: number; text: string; bg?: string; fg?: string; size?: number}> = ({
  x,
  y,
  text,
  bg = C.white,
  fg = C.ink,
  size = 32,
}) => <Plate x={x} y={y} lines={[text]} size={size} bg={bg} fg={fg} />;

/* ------------------------------------------------------------------ */
/* Animasi masuk / efek                                                */
/* ------------------------------------------------------------------ */
export const Appear: React.FC<{
  at: number;
  out?: number;
  from?: 'scale' | 'up' | 'down' | 'left' | 'right' | 'fade';
  dist?: number;
  origin?: string;
  children?: React.ReactNode;
}> = ({at, out, from = 'scale', dist = 70, origin = 'center center', children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = sec(at);
  if (frame < a) return null;
  const p = spring({frame: frame - a, fps, config: {damping: 12, stiffness: 130, mass: 0.7}});
  let o = Math.min(1, p * 2);
  if (out !== undefined) {
    const b = sec(out);
    if (frame >= b + 8) return null;
    o *= interpolate(frame, [b, b + 8], [1, 0], CL);
  }
  const q = 1 - p;
  const tr =
    from === 'scale'
      ? `scale(${0.5 + 0.5 * p})`
      : from === 'up'
        ? `translateY(${q * dist}px)`
        : from === 'down'
          ? `translateY(${-q * dist}px)`
          : from === 'left'
            ? `translateX(${-q * dist}px)`
            : from === 'right'
              ? `translateX(${q * dist}px)`
              : 'none';
  return (
    <g opacity={o} style={{transform: tr, transformBox: 'fill-box', transformOrigin: origin}}>
      {children}
    </g>
  );
};

/** Plate yang muncul dengan animasi pop. */
export const Label: React.FC<{
  at: number;
  out?: number;
  x: number;
  y: number;
  lines: string[];
  sub?: string[];
  size?: number;
  bg?: string;
  fg?: string;
  subFg?: string;
  from?: 'scale' | 'up' | 'down' | 'left' | 'right' | 'fade';
}> = ({at, out, from = 'scale', ...rest}) => (
  <Appear at={at} out={out} from={from}>
    <Plate {...rest} />
  </Appear>
);

export const Float: React.FC<{amp?: number; speed?: number; phase?: number; children?: React.ReactNode}> = ({
  amp = 8,
  speed = 0.08,
  phase = 0,
  children,
}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(0 ${Math.sin(f * speed + phase) * amp})`}>{children}</g>;
};

export const Sparkle: React.FC<{x: number; y: number; s?: number; color?: string; phase?: number}> = ({
  x,
  y,
  s = 1,
  color = C.yellow,
  phase = 0,
}) => {
  const f = useCurrentFrame();
  const k = 0.6 + 0.5 * Math.sin(f * 0.25 + phase);
  return (
    <path
      d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z"
      transform={`translate(${x} ${y}) scale(${s * k}) rotate(${f * 2})`}
      fill={color}
      {...ST}
      strokeWidth={3}
    />
  );
};

export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  at: number;
  dur?: number;
  color?: string;
  w?: number;
}> = ({x1, y1, x2, y2, at, dur = 0.8, color = C.ink, w = 8}) => {
  const t = useT();
  const p = prog(t, at, at + dur);
  if (p <= 0) return null;
  const ex = lerp(x1, x2, p);
  const ey = lerp(y1, y2, p);
  const a = Math.atan2(y2 - y1, x2 - x1);
  const L = 30;
  const pts = [
    [ex, ey],
    [ex - L * Math.cos(a - 0.5), ey - L * Math.sin(a - 0.5)],
    [ex - L * Math.cos(a + 0.5), ey - L * Math.sin(a + 0.5)],
  ]
    .map((q) => q.join(','))
    .join(' ');
  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={pts} fill={color} stroke={color} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

export const Bubble: React.FC<{
  at: number;
  out?: number;
  x: number;
  y: number;
  lines?: string[];
  size?: number;
  tail?: number;
  w?: number;
  h?: number;
  children?: React.ReactNode;
}> = ({at, out, x, y, lines = [], size = 34, tail = -40, w, h, children}) => {
  const bw = w ?? Math.max(...lines.map((l) => tw(l, size)), 60) + 50;
  const bh = h ?? lines.length * size * 1.2 + 34;
  return (
    <Appear at={at} out={out} origin="center bottom">
      <path
        d={`M${x + tail - 16} ${y + bh / 2 - 6} L${x + tail} ${y + bh / 2 + 32} L${x + tail + 18} ${y + bh / 2 - 6}Z`}
        fill="#fff"
        {...ST}
      />
      <rect x={x - bw / 2} y={y - bh / 2} width={bw} height={bh} rx={30} fill="#fff" {...ST} />
      {lines.map((l, i) => (
        <Txt key={i} x={x} y={y - bh / 2 + 17 + size * 0.6 + i * size * 1.2} size={size}>
          {l}
        </Txt>
      ))}
      {children}
    </Appear>
  );
};

/* ------------------------------------------------------------------ */
/* Kamera & efek hand-drawn                                            */
/* ------------------------------------------------------------------ */
export type CamKey = {t: number; x: number; y: number; z: number};

/** Kamera virtual: pan + zoom antar keyframe (t harus menaik). */
export const Camera: React.FC<{keys: CamKey[]; children?: React.ReactNode}> = ({keys, children}) => {
  const t = useT();
  const ts = keys.map((k) => k.t);
  const o = {...CL, easing: Easing.inOut(Easing.cubic)};
  const x = interpolate(t, ts, keys.map((k) => k.x), o);
  const y = interpolate(t, ts, keys.map((k) => k.y), o);
  const z = interpolate(t, ts, keys.map((k) => k.z), o);
  return <g transform={`translate(960 540) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};

/** Menambahkan getaran garis hand-drawn (filter didefinisikan di Shell). */
export const Rough: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g filter="url(#rough)">{children}</g>
);

/* ------------------------------------------------------------------ */
/* Shell: pembungkus tiap scene                                        */
/* ------------------------------------------------------------------ */
const mmss = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const Shell: React.FC<{sc: SceneInfo; sfx: Sfx[]; children?: React.ReactNode}> = ({sc, sfx, children}) => {
  const f = useCurrentFrame();
  const n = NARRATORS[sc.narrator];
  const first = sc.index === 0;
  const last = sc.index === SCENES.length - 1;
  const seed = (Math.floor(f / 5) % 4) + 1;
  const ease = Easing.inOut(Easing.cubic);

  // Wipe transisi: masuk (0-14 frame) dan keluar (12 frame terakhir)
  let wipeX = -2200;
  if (!first && f < 14) wipeX = interpolate(f, [0, 14], [0, 1920], {...CL, easing: ease});
  else if (!last && f > sc.frames - 12) wipeX = interpolate(f, [sc.frames - 12, sc.frames], [-1920, 0], {...CL, easing: ease});

  const gs = (sc.from + f) / FPS;
  const talking = f > sec(LEAD);
  const endFade = last ? interpolate(f, [sc.frames - 90, sc.frames - 6], [0, 1], CL) : 0;

  return (
    <AbsoluteFill style={{background: C.cream}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <filter id="rough" filterUnits="userSpaceOnUse" x={-20} y={-20} width={1960} height={1120}>
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        {children}

        {/* progres + timecode */}
        <rect x={0} y={0} width={1920} height={10} fill="#000" opacity={0.12} />
        <rect x={0} y={0} width={(1920 * (sc.from + f)) / TOTAL_FRAMES} height={10} fill={n.color} />
        <Txt x={1890} y={44} size={26} anchor="end" color={C.ink} weight={600}>
          {`${mmss(gs)} / 07:00`}
        </Txt>

        {/* badge narator */}
        <g transform="translate(36 976)">
          <rect x={5} y={7} width={580} height={70} rx={35} fill={C.ink} opacity={0.8} />
          <rect width={580} height={70} rx={35} fill="#fff" {...ST} strokeWidth={4} />
          <circle cx={36} cy={35} r={26} fill={n.color} {...ST} strokeWidth={4} />
          <Txt x={36} y={37} size={30}>
            {n.name[0]}
          </Txt>
          <Txt x={76} y={22} size={20} anchor="start" weight={600} color="#4b6358">
            {n.label}
          </Txt>
          <Txt x={76} y={47} size={28} anchor="start">
            {n.name}
          </Txt>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={520 + i * 12}
              y={35 - (talking ? 6 + Math.abs(Math.sin(f * 0.5 + i * 1.3)) * 14 : 4) / 2}
              width={7}
              height={talking ? 6 + Math.abs(Math.sin(f * 0.5 + i * 1.3)) * 14 : 4}
              rx={3}
              fill={n.color}
            />
          ))}
        </g>

        {/* transisi */}
        <g transform={`translate(${wipeX} 0)`}>
          <rect x={-40} y={0} width={40} height={1080} fill={C.yellow} />
          <rect x={1920} y={0} width={40} height={1080} fill={C.orange} />
          <rect x={0} y={0} width={1920} height={1080} fill={C.deep} />
          <circle cx={960} cy={540} r={150} fill={C.emerald} opacity={0.5} />
        </g>

        {last && <rect x={0} y={0} width={1920} height={1080} fill="#04140f" opacity={endFade} />}
      </svg>

      {/* suara */}
      <Sequence from={sec(LEAD)}>
        <Audio src={staticFile(`audio/${sc.id}.mp3`)} volume={1} />
      </Sequence>
      {!first && (
        <Sequence from={0} durationInFrames={sec(2)}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.35} />
        </Sequence>
      )}
      {sfx.map((s, i) => (
        <Sequence key={i} from={sec(s.at)} durationInFrames={sec(2)}>
          <Audio src={staticFile(`sfx/${s.name}.wav`)} volume={s.vol ?? 0.5} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
