import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {FPS} from './timeline';
import {ST, Txt} from './kit';

/* ================================================================== */
/* KARAKTER                                                            */
/* ================================================================== */
export type HS = 'short' | 'long' | 'bun' | 'curly' | 'bald' | 'cap';
export type Acc =
  | 'glasses'
  | 'sunglasses'
  | 'apron'
  | 'mustache'
  | 'sunhat'
  | 'beret'
  | 'headband'
  | 'tie'
  | 'headset';
export type Mood = 'happy' | 'tired' | 'sad' | 'wow' | 'angry';
export type Arms = 'down' | 'wave' | 'up' | 'cheer' | 'hold' | 'point' | 'type' | 'shrug';

export type Look = {skin?: string; hair?: string; hs?: HS; shirt?: string; pants?: string; acc?: Acc[]};

/** Tokoh tetap: desain konsisten dari awal sampai akhir video. */
export const CAST: Record<string, Look> = {
  raka: {skin: '#e8b48a', hair: '#2b1b12', hs: 'cap', shirt: C.emerald, pants: '#1e3a5f', acc: ['apron']},
  dimas: {skin: '#f1c19b', hair: '#1f2937', hs: 'short', shirt: C.blue, pants: '#334155', acc: ['glasses']},
  lia: {skin: '#d9a07a', hair: '#3b1d12', hs: 'long', shirt: C.pink, pants: '#1f2937', acc: []},
  nadia: {skin: '#f6d0b0', hair: '#7c2d12', hs: 'curly', shirt: C.orange, pants: '#4c3a8a', acc: ['beret']},
  pedagang: {skin: '#c68642', hair: '#d1d5db', hs: 'short', shirt: C.yellow, pants: '#475569', acc: ['apron', 'mustache']},
  researcher: {skin: '#e9b98f', hair: '#111827', hs: 'bun', shirt: '#dbeafe', pants: '#0f766e', acc: ['glasses', 'headset']},
  tourist: {skin: '#f3c9a5', hair: '#111827', hs: 'short', shirt: '#fda4af', pants: '#f8fafc', acc: ['sunglasses', 'sunhat']},
};

export const CROWD: Look[] = [
  {skin: '#e8b48a', hair: '#1f2937', hs: 'short', shirt: C.pink, pants: '#334155'},
  {skin: '#c68642', hair: '#111827', hs: 'long', shirt: C.yellow, pants: '#1e3a5f'},
  {skin: '#f1c19b', hair: '#6b3f1d', hs: 'bun', shirt: C.blue, pants: '#14532d'},
  {skin: '#8d5524', hair: '#111827', hs: 'curly', shirt: C.orange, pants: '#334155'},
  {skin: '#f6d0b0', hair: '#92400e', hs: 'short', shirt: C.emerald, pants: '#1f2937'},
  {skin: '#d9a07a', hair: '#111827', hs: 'cap', shirt: C.white, pants: '#1e3a5f'},
  {skin: '#e8b48a', hair: '#3b1d12', hs: 'long', shirt: C.mint, pants: '#4c3a8a'},
  {skin: '#a9714b', hair: '#111827', hs: 'bald', shirt: C.blue, pants: '#475569'},
];

export type PersonProps = Look & {
  x: number;
  y: number; // posisi telapak kaki
  s?: number;
  flip?: boolean;
  walk?: boolean;
  talk?: boolean;
  mood?: Mood;
  arms?: Arms;
  holding?: React.ReactNode; // benda di tangan kanan
  sweat?: boolean;
  phase?: number;
  lean?: number;
};

export const Person: React.FC<PersonProps> = ({
  x,
  y,
  s = 1,
  flip = false,
  skin = '#f1c19b',
  hair = '#2b1b12',
  hs = 'short',
  shirt = C.emerald,
  pants = '#1e3a5f',
  acc = [],
  walk = false,
  talk = false,
  mood = 'happy',
  arms = 'down',
  holding,
  sweat = false,
  phase = 0,
  lean = 0,
}) => {
  const f = useCurrentFrame() + phase;
  const sw = walk ? Math.sin(f * 0.4) * 26 : 0;
  const bob = Math.sin(f * (walk ? 0.8 : 0.15)) * (walk ? 4 : 2);
  const droop = mood === 'tired' || mood === 'sad';
  const body = lean + (droop ? -5 : 0);
  const closed = f % 120 < 4 || mood === 'tired';
  const mo = talk ? 3 + Math.abs(Math.sin(f * 0.65)) * 10 : 0;
  const has = (a: Acc) => acc.includes(a);

  let rA = -8;
  let lA = 8;
  if (arms === 'wave') rA = -150 + Math.sin(f * 0.4) * 24;
  else if (arms === 'up' || arms === 'cheer') {
    const w = Math.sin(f * 0.45) * 10;
    rA = -155 + w;
    lA = 155 - w;
  } else if (arms === 'hold') {
    rA = 50;
    lA = -50;
  } else if (arms === 'type') {
    rA = 52 + Math.sin(f * 0.9) * 7;
    lA = -52 - Math.sin(f * 0.9 + 2) * 7;
  } else if (arms === 'point') rA = -100;
  else if (arms === 'shrug') {
    rA = -32;
    lA = 32;
  } else if (walk) {
    rA = -8 - sw * 0.8;
    lA = 8 - sw * 0.8;
  }

  const arm = (sx: number, ang: number, hold?: React.ReactNode) => (
    <g transform={`rotate(${ang} ${sx} -195)`}>
      <line x1={sx} y1={-195} x2={sx} y2={-112} stroke={C.ink} strokeWidth={26} strokeLinecap="round" />
      <line x1={sx} y1={-195} x2={sx} y2={-112} stroke={shirt} strokeWidth={16} strokeLinecap="round" />
      <circle cx={sx} cy={-103} r={13} fill={skin} {...ST} strokeWidth={4} />
      {hold && <g transform={`translate(${sx} -100)`}>{hold}</g>}
    </g>
  );

  const mouth = talk ? (
    <ellipse cx={0} cy={-250} rx={11} ry={mo} fill="#7f1d1d" {...ST} strokeWidth={3} />
  ) : mood === 'sad' ? (
    <path d="M-12 -246 Q0 -258 12 -246" fill="none" {...ST} strokeWidth={4} />
  ) : mood === 'wow' ? (
    <ellipse cx={0} cy={-248} rx={8} ry={10} fill="#7f1d1d" {...ST} strokeWidth={3} />
  ) : mood === 'tired' || mood === 'angry' ? (
    <path d="M-10 -248 H10" fill="none" {...ST} strokeWidth={4} />
  ) : (
    <path d="M-15 -254 Q0 -236 15 -254" fill="#fff" {...ST} strokeWidth={4} />
  );

  const brows =
    mood === 'sad' || mood === 'tired' ? (
      <>
        <path d="M-32 -292 L-9 -302" fill="none" {...ST} strokeWidth={5} />
        <path d="M32 -292 L9 -302" fill="none" {...ST} strokeWidth={5} />
      </>
    ) : mood === 'angry' ? (
      <>
        <path d="M-32 -302 L-9 -293" fill="none" {...ST} strokeWidth={5} />
        <path d="M32 -302 L9 -293" fill="none" {...ST} strokeWidth={5} />
      </>
    ) : (
      <>
        <path d="M-31 -297 Q-19 -306 -7 -297" fill="none" {...ST} strokeWidth={5} />
        <path d="M31 -297 Q19 -306 7 -297" fill="none" {...ST} strokeWidth={5} />
      </>
    );

  const eye = (cx: number) =>
    closed ? (
      <path d={`M${cx - 8} -274 Q${cx} -267 ${cx + 8} -274`} fill="none" {...ST} strokeWidth={4} />
    ) : (
      <g>
        <ellipse cx={cx} cy={-275} rx={6.5} ry={9} fill={C.ink} />
        <circle cx={cx + 2} cy={-278} r={2.5} fill="#fff" />
      </g>
    );

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={62} ry={11} fill="#000" opacity={0.13} />
      {/* kaki */}
      <g transform={`rotate(${sw} -21 -100)`}>
        <rect x={-34} y={-100} width={26} height={94} rx={12} fill={pants} {...ST} />
        <ellipse cx={-18} cy={-4} rx={24} ry={11} fill={C.ink} />
      </g>
      <g transform={`rotate(${-sw} 21 -100)`}>
        <rect x={8} y={-100} width={26} height={94} rx={12} fill={pants} {...ST} />
        <ellipse cx={24} cy={-4} rx={24} ry={11} fill={C.ink} />
      </g>

      <g transform={`translate(0 ${bob}) rotate(${body} 0 -90)`}>
        {/* rambut belakang */}
        {hs === 'long' && (
          <path d="M-58 -280 Q-68 -200 -44 -194 L-30 -232 L30 -232 L44 -194 Q68 -200 58 -280Z" fill={hair} {...ST} />
        )}
        {/* badan */}
        <rect x={-40} y={-215} width={80} height={132} rx={30} fill={shirt} {...ST} />
        {has('apron') && (
          <>
            <path d="M-30 -204 L30 -204 L34 -90 Q0 -78 -34 -90Z" fill="#fff" {...ST} strokeWidth={4} />
            <line x1={-24} y1={-206} x2={-10} y2={-215} stroke={C.ink} strokeWidth={4} />
            <line x1={24} y1={-206} x2={10} y2={-215} stroke={C.ink} strokeWidth={4} />
          </>
        )}
        {has('tie') && <path d="M0 -212 L-9 -190 L0 -130 L9 -190Z" fill={C.red} {...ST} strokeWidth={3} />}
        {/* lengan */}
        {arm(-40, lA)}
        {arm(40, rA, holding)}

        {/* kepala */}
        <circle cx={-54} cy={-270} r={10} fill={skin} {...ST} strokeWidth={4} />
        <circle cx={54} cy={-270} r={10} fill={skin} {...ST} strokeWidth={4} />
        <ellipse cx={0} cy={-272} rx={54} ry={50} fill={skin} {...ST} />
        <circle cx={-33} cy={-256} r={9} fill={C.pink} opacity={0.45} />
        <circle cx={33} cy={-256} r={9} fill={C.pink} opacity={0.45} />
        {eye(-19)}
        {eye(19)}
        {brows}
        {mouth}
        {has('mustache') && (
          <path d="M-18 -258 Q-9 -266 0 -258 Q9 -266 18 -258 Q9 -250 0 -256 Q-9 -250 -18 -258Z" fill={hair} {...ST} strokeWidth={3} />
        )}

        {/* rambut depan */}
        {hs !== 'bald' && (
          <path d="M-54 -276 A54 54 0 0 1 54 -276 Q36 -302 8 -296 Q-20 -308 -54 -276Z" fill={hair} {...ST} />
        )}
        {hs === 'bun' && <circle cx={0} cy={-340} r={20} fill={hair} {...ST} />}
        {hs === 'curly' &&
          [-44, -22, 0, 22, 44].map((cx) => (
            <circle key={cx} cx={cx} cy={-322 + Math.abs(cx) * 0.25} r={22} fill={hair} {...ST} />
          ))}
        {hs === 'cap' && (
          <>
            <path d="M-56 -286 A56 56 0 0 1 56 -286Z" fill={shirt} {...ST} />
            <path d="M14 -288 L88 -288 Q96 -272 72 -274 L14 -276Z" fill={shirt} {...ST} />
          </>
        )}

        {/* aksesori */}
        {has('glasses') && (
          <g fill="#fff" fillOpacity={0.35} {...ST} strokeWidth={4}>
            <circle cx={-19} cy={-275} r={16} />
            <circle cx={19} cy={-275} r={16} />
            <line x1={-3} y1={-275} x2={3} y2={-275} />
          </g>
        )}
        {has('sunglasses') && (
          <g fill={C.ink} {...ST} strokeWidth={4}>
            <rect x={-38} y={-290} width={32} height={22} rx={8} />
            <rect x={6} y={-290} width={32} height={22} rx={8} />
            <line x1={-6} y1={-282} x2={6} y2={-282} />
          </g>
        )}
        {has('headband') && <path d="M-52 -298 Q0 -314 52 -298" fill="none" stroke={C.pink} strokeWidth={10} strokeLinecap="round" />}
        {has('beret') && (
          <g transform="rotate(-10 -6 -322)">
            <ellipse cx={-6} cy={-322} rx={62} ry={22} fill={C.pink} {...ST} />
            <circle cx={-6} cy={-346} r={7} fill={C.pink} {...ST} strokeWidth={4} />
          </g>
        )}
        {has('sunhat') && (
          <g>
            <ellipse cx={0} cy={-312} rx={82} ry={15} fill="#f5d77a" {...ST} />
            <path d="M-44 -314 Q-44 -362 0 -362 Q44 -362 44 -314Z" fill="#f5d77a" {...ST} />
            <rect x={-44} y={-326} width={88} height={12} fill={C.orange} />
          </g>
        )}
        {has('headset') && (
          <g fill="none" {...ST} strokeWidth={6}>
            <path d="M-56 -276 Q-56 -334 0 -334 Q56 -334 56 -276" />
            <path d="M-54 -262 Q-40 -236 -20 -240" />
          </g>
        )}
        {sweat && (
          <path
            d="M58 -300 q-9 15 0 22 q9 -7 0 -22z"
            transform={`translate(0 ${(f % 36) * 0.9})`}
            opacity={1 - (f % 36) / 40}
            fill="#7dd3fc"
            {...ST}
            strokeWidth={3}
          />
        )}
      </g>
    </g>
  );
};

/** Orang berjalan bolak-balik (ping-pong). */
export const Walker: React.FC<{
  from: number;
  to: number;
  y: number;
  period: number;
  offset?: number;
  s?: number;
} & Look> = ({from, to, y, period, offset = 0, s = 1, ...look}) => {
  const f = useCurrentFrame() + offset;
  const ph = (f / period) % 2;
  const u = ph < 1 ? ph : 2 - ph;
  const dir = ph < 1 ? 1 : -1;
  const x = from + (to - from) * u;
  return <Person {...look} x={x} y={y} s={s} walk flip={dir * (to - from) < 0} phase={offset} />;
};

/** Orang yang muncul di waktu tertentu dan berjalan antar titik (keys: t detik, x posisi). */
export const Mover: React.FC<
  {
    keys: {t: number; x: number}[];
    y: number;
    s?: number;
    restFlip?: boolean;
    talk?: boolean;
    mood?: Mood;
    arms?: Arms;
    holding?: React.ReactNode;
    phase?: number;
  } & Look
> = ({keys, y, s = 1, restFlip = false, talk, mood, arms = 'down', holding, phase, ...look}) => {
  const t = useCurrentFrame() / FPS;
  if (t < keys[0].t) return null;
  const ts = keys.map((k) => k.t);
  const xs = keys.map((k) => k.x);
  const ip = (tt: number) => interpolate(tt, ts, xs, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x = ip(t);
  const dx = ip(t + 0.08) - ip(t - 0.08);
  const moving = Math.abs(dx) > 0.4;
  return (
    <Person
      {...look}
      x={x}
      y={y}
      s={s}
      walk={moving}
      flip={moving ? dx < 0 : restFlip}
      talk={moving ? false : talk}
      mood={mood}
      arms={moving ? 'down' : arms}
      holding={moving ? undefined : holding}
      phase={phase}
    />
  );
};

/* ================================================================== */
/* LATAR PASAR                                                         */
/* ================================================================== */
export const Sky: React.FC<{x0?: number; w?: number}> = ({x0 = 0, w = 1920}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fdcff" />
          <stop offset="1" stopColor="#fff4cc" />
        </linearGradient>
      </defs>
      <rect x={x0} y={-300} width={w} height={1200} fill="url(#skyg)" />
      <g transform={`translate(${x0 + 1650} 170) rotate(${f * 0.6})`}>
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={0} y1={-100} x2={0} y2={-130} stroke={C.yellow} strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 30})`} />
        ))}
        <circle r={82} fill={C.yellow} {...ST} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <Cloud key={i} x={x0 + ((i * 1000 + f * 0.35) % (w + 400)) - 200} y={150 + (i % 3) * 60} />
      ))}
    </g>
  );
};

export const Cloud: React.FC<{x: number; y: number; dark?: boolean; s?: number}> = ({x, y, dark = false, s = 1}) => {
  const f = useCurrentFrame();
  const col = dark ? '#94a3b8' : '#fff';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 20 Q-90 -10 -55 -15 Q-50 -50 -10 -40 Q20 -65 50 -35 Q95 -35 85 10 Q90 25 60 25 H-60Z" fill={col} {...ST} strokeWidth={4} />
      {dark &&
        [0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={-50 + i * 28} y1={40 + ((f * 6 + i * 23) % 60)} x2={-56 + i * 28} y2={56 + ((f * 6 + i * 23) % 60)} stroke="#38a1f3" strokeWidth={5} strokeLinecap="round" />
        ))}
    </g>
  );
};

export const Ground: React.FC<{x0?: number; w?: number}> = ({x0 = 0, w = 1920}) => (
  <g>
    <rect x={x0} y={820} width={w} height={400} fill={C.ground} />
    <rect x={x0} y={820} width={w} height={14} fill={C.emerald} {...ST} strokeWidth={4} />
    {Array.from({length: Math.ceil(w / 160)}, (_, i) => (
      <line key={i} x1={x0 + i * 160} y1={934} x2={x0 + i * 160 + 90} y2={934} stroke="#cdb67f" strokeWidth={8} strokeLinecap="round" />
    ))}
  </g>
);

export const Bunting: React.FC<{x1: number; x2: number; y: number; sag?: number}> = ({x1, x2, y, sag = 46}) => {
  const f = useCurrentFrame();
  const n = Math.max(6, Math.round((x2 - x1) / 120));
  const cols = [C.emerald, C.yellow, C.orange, C.blue, C.pink, C.white];
  const py = (t: number) => y + sag * 4 * t * (1 - t);
  return (
    <g>
      <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} fill="none" stroke={C.ink} strokeWidth={4} />
      {Array.from({length: n}, (_, i) => {
        const t = (i + 0.5) / n;
        const px = x1 + (x2 - x1) * t;
        const yy = py(t);
        return (
          <path
            key={i}
            d="M-20 0 L20 0 L0 44Z"
            transform={`translate(${px} ${yy}) rotate(${Math.sin(f * 0.07 + i) * 6} 0 0)`}
            fill={cols[i % cols.length]}
            {...ST}
            strokeWidth={3}
          />
        );
      })}
    </g>
  );
};

export type Goods = 'veg' | 'fruit' | 'cloth' | 'snack';

export const Stall: React.FC<{
  x: number;
  y: number;
  w?: number;
  s?: number;
  sign: string;
  a?: string;
  b?: string;
  goods?: Goods;
  busy?: boolean;
  children?: React.ReactNode;
}> = ({x, y, w = 420, s = 1, sign, a = C.emerald, b = C.white, goods = 'veg', busy = true, children}) => {
  const left = x - w / 2;
  const n = 8;
  const sw = w / n;
  const cnt = busy ? 7 : 3;
  const palette: Record<Goods, string[]> = {
    veg: ['#ef4444', '#4ade80', C.orange, C.yellow],
    fruit: [C.orange, C.yellow, C.pink, '#ef4444'],
    snack: ['#f59e0b', '#fde68a', '#fb7185', '#fcd34d'],
    cloth: [C.pink, C.blue, C.yellow, C.emerald],
  };
  const col = palette[goods];
  return (
    <g transform={s !== 1 ? `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})` : undefined}>
      <rect x={left + 14} y={y - 400} width={w - 28} height={400} fill="#fff1c9" {...ST} />
      <rect x={left} y={y - 430} width={16} height={430} fill={C.wood} {...ST} />
      <rect x={left + w - 16} y={y - 430} width={16} height={430} fill={C.wood} {...ST} />
      {goods === 'cloth' &&
        Array.from({length: 6}, (_, i) => (
          <rect key={i} x={left + 40 + i * ((w - 120) / 5)} y={y - 372} width={34} height={150 + (i % 2) * 30} rx={6} fill={col[i % 4]} {...ST} strokeWidth={4} />
        ))}
      {busy && goods !== 'cloth' &&
        Array.from({length: 5}, (_, i) => (
          <circle key={i} cx={left + 60 + i * ((w - 120) / 4)} cy={y - 250} r={20} fill={col[i % 4]} {...ST} strokeWidth={4} />
        ))}
      {children}
      <rect x={left + 6} y={y - 150} width={w - 12} height={150} rx={10} fill={C.wood} {...ST} />
      <rect x={left - 4} y={y - 168} width={w + 8} height={26} rx={8} fill="#a16207" {...ST} />
      {goods !== 'cloth' &&
        Array.from({length: cnt}, (_, i) => (
          <g key={i}>
            {goods === 'snack' ? (
              <rect x={left + 24 + i * ((w - 80) / Math.max(1, cnt - 1)) - 18} y={y - 206} width={36} height={32} rx={8} fill={col[i % 4]} {...ST} strokeWidth={4} />
            ) : (
              <circle cx={left + 40 + i * ((w - 80) / Math.max(1, cnt - 1))} cy={y - 190} r={22} fill={col[i % 4]} {...ST} strokeWidth={4} />
            )}
          </g>
        ))}
      {Array.from({length: n}, (_, i) => (
        <path
          key={i}
          d={`M${left + i * sw} ${y - 440} h${sw} v64 a${sw / 2} ${sw / 2} 0 0 1 ${-sw} 0z`}
          fill={i % 2 ? b : a}
          {...ST}
        />
      ))}
      <rect x={x - w * 0.3} y={y - 508} width={w * 0.6} height={58} rx={16} fill={C.yellow} {...ST} />
      <Txt x={x} y={y - 479} size={Math.min(34, (w * 0.56) / Math.max(4, sign.length * 0.66))}>
        {sign}
      </Txt>
    </g>
  );
};

export const Cart: React.FC<{x: number; y: number; label: string}> = ({x, y, label}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <line x1={x} y1={y - 340} x2={x} y2={y - 180} stroke={C.ink} strokeWidth={8} />
      <path d={`M${x - 170} ${y - 300} A170 120 0 0 1 ${x + 170} ${y - 300}Z`} fill={C.orange} {...ST} />
      {[-110, -55, 0, 55, 110].map((dx) => (
        <path key={dx} d={`M${x} ${y - 420} L${x + dx} ${y - 300}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />
      ))}
      <rect x={x - 130} y={y - 190} width={260} height={120} rx={18} fill={C.blue} {...ST} />
      <rect x={x - 110} y={y - 178} width={220} height={52} rx={10} fill="#e0f2fe" {...ST} strokeWidth={4} />
      <Txt x={x} y={y - 152} size={30}>
        {label}
      </Txt>
      {[-80, 80].map((dx) => (
        <g key={dx}>
          <circle cx={x + dx} cy={y - 44} r={42} fill={C.ink} />
          <circle cx={x + dx} cy={y - 44} r={16} fill="#cbd5e1" />
        </g>
      ))}
      {[0, 1, 2].map((i) => {
        const p = (f / 45 + i / 3) % 1;
        return <circle key={i} cx={x - 40 + i * 40 + Math.sin(p * 6) * 8} cy={y - 210 - p * 110} r={12 + p * 12} fill="#fff" opacity={0.9 - p * 0.9} />;
      })}
    </g>
  );
};

export const Desk: React.FC<{cx: number; w?: number; y?: number}> = ({cx, w = 420, y = 790}) => (
  <g>
    <rect x={cx - w / 2} y={y} width={w} height={26} rx={8} fill="#a16207" {...ST} />
    <rect x={cx - w / 2 + 16} y={y + 26} width={w - 32} height={120} fill={C.wood} {...ST} />
  </g>
);

export const Office: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#e6fbf0" />
    {[200, 810, 1420].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={110} width={300} height={260} rx={16} fill="#bfe9ff" {...ST} />
        <line x1={wx + 150} y1={110} x2={wx + 150} y2={370} stroke={C.ink} strokeWidth={5} />
        <line x1={wx} y1={240} x2={wx + 300} y2={240} stroke={C.ink} strokeWidth={5} />
      </g>
    ))}
    <rect x={0} y={800} width={1920} height={280} fill="#e7c9a0" />
    <rect x={0} y={790} width={1920} height={16} fill={C.deep} />
    <g transform="translate(90 800)">
      <rect x={-30} y={-70} width={60} height={70} rx={10} fill={C.orange} {...ST} />
      {[-40, 0, 40].map((dx) => (
        <ellipse key={dx} cx={dx} cy={-110} rx={22} ry={46} fill={C.emerald} {...ST} transform={`rotate(${dx} ${dx} -80)`} />
      ))}
    </g>
  </g>
);

/* ================================================================== */
/* PILAR & BANGUNAN                                                    */
/* ================================================================== */
export const Pillar: React.FC<{
  cx: number;
  w?: number;
  top?: number;
  base?: number;
  color: string;
  p: number;
  children?: React.ReactNode;
}> = ({cx, w = 240, top = 360, base = 800, color, p, children}) => {
  const h = (base - top) * p;
  const ty = base - h;
  return (
    <g>
      {p > 0.01 && (
        <>
          <rect x={cx - w / 2} y={ty} width={w} height={h} fill={color} {...ST} />
          {[1, 2, 3].map((i) => (
            <line key={i} x1={cx - w / 2 + (w * i) / 4} y1={ty + 8} x2={cx - w / 2 + (w * i) / 4} y2={base - 8} stroke={C.ink} strokeOpacity={0.22} strokeWidth={4} />
          ))}
          <rect x={cx - w / 2 - 24} y={ty - 26} width={w + 48} height={30} rx={8} fill="#fff" {...ST} />
        </>
      )}
      <rect x={cx - w / 2 - 24} y={base} width={w + 48} height={30} rx={8} fill="#94a3b8" {...ST} />
      {p > 0.92 && children}
    </g>
  );
};

export const Roof: React.FC<{x1: number; x2: number; y: number; h?: number; at: number; label?: string}> = ({
  x1,
  x2,
  y,
  h = 160,
  at,
  label,
}) => {
  const f = useCurrentFrame();
  const mid = (x1 + x2) / 2;
  return (
    <g>
      {/* appear dibuat manual agar bisa dipakai di dalam Rough */}
      <RoofInner x1={x1} x2={x2} y={y} h={h} mid={mid} f={f} at={at} label={label} />
    </g>
  );
};

const RoofInner: React.FC<{x1: number; x2: number; y: number; h: number; mid: number; f: number; at: number; label?: string}> = ({
  x1,
  x2,
  y,
  h,
  mid,
  f,
  at,
  label,
}) => {
  const a = Math.round(at * FPS);
  if (f < a) return null;
  const k = Math.min(1, (f - a) / 18);
  const drop = (1 - k) * -320;
  return (
    <g transform={`translate(0 ${drop})`} opacity={Math.min(1, k * 2)}>
      <path d={`M${x1 - 50} ${y} L${mid} ${y - h} L${x2 + 50} ${y}Z`} fill={C.orange} {...ST} />
      <rect x={x1 - 50} y={y - 4} width={x2 - x1 + 100} height={28} rx={8} fill={C.yellow} {...ST} />
      <line x1={mid} y1={y - h} x2={mid} y2={y - h - 90} stroke={C.ink} strokeWidth={6} />
      <path d={`M${mid} ${y - h - 90} q40 ${-14 + Math.sin(f * 0.2) * 8} 80 0 q-40 ${16 + Math.sin(f * 0.2) * 8} -80 0z`} fill={C.pink} {...ST} strokeWidth={4} />
      {label && (
        <Txt x={mid} y={y - h * 0.38} size={56} color="#fff" stroke={C.ink}>
          {label}
        </Txt>
      )}
    </g>
  );
};

/* ================================================================== */
/* IKON & BENDA                                                        */
/* ================================================================== */
export type IconKind =
  | 'heart'
  | 'bulb'
  | 'paper'
  | 'coin'
  | 'box'
  | 'mega'
  | 'magnify'
  | 'calendar'
  | 'lock'
  | 'flask'
  | 'check'
  | 'cross'
  | 'star'
  | 'pie'
  | 'building'
  | 'group'
  | 'chart';

export const Icon: React.FC<{kind: IconKind; x: number; y: number; s?: number; color?: string}> = ({
  kind,
  x,
  y,
  s = 1,
  color,
}) => {
  const f = useCurrentFrame();
  let g: React.ReactNode = null;
  switch (kind) {
    case 'heart':
      g = <path d="M0 34 C-60 -6 -40 -52 0 -24 C40 -52 60 -6 0 34Z" fill={color ?? C.red} {...ST} transform={`scale(${1 + 0.06 * Math.sin(f * 0.25)})`} />;
      break;
    case 'bulb':
      g = (
        <>
          {[-70, -35, 0, 35, 70].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <line key={a} x1={Math.sin(r) * 42} y1={-14 - Math.cos(r) * 42} x2={Math.sin(r) * 58} y2={-14 - Math.cos(r) * 58} stroke={C.orange} strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f * 0.3 + a)} />
            );
          })}
          <circle cx={0} cy={-14} r={30} fill={C.yellow} {...ST} />
          <rect x={-14} y={14} width={28} height={22} rx={6} fill="#e5e7eb" {...ST} />
        </>
      );
      break;
    case 'paper':
      g = (
        <>
          <rect x={-35} y={-45} width={70} height={90} rx={6} fill="#fff" {...ST} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={-22} y1={-26 + i * 18} x2={22 - (i % 2) * 10} y2={-26 + i * 18} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
          ))}
        </>
      );
      break;
    case 'coin':
      g = (
        <>
          <circle r={30} fill={C.yellow} {...ST} />
          <Txt x={0} y={2} size={36}>
            $
          </Txt>
        </>
      );
      break;
    case 'box':
      g = (
        <>
          <path d="M-40 -10 L0 -30 L40 -10 L40 30 L0 48 L-40 30Z" fill={color ?? C.orange} {...ST} />
          <path d="M-40 -10 L0 8 L40 -10 M0 8 L0 48" fill="none" {...ST} />
        </>
      );
      break;
    case 'mega':
      g = (
        <>
          <path d="M-40 -14 L22 -44 L22 44 L-40 14Z" fill={C.pink} {...ST} />
          <rect x={-56} y={-16} width={20} height={32} rx={6} fill={C.yellow} {...ST} />
          {[0, 1].map((i) => (
            <path key={i} d={`M${36 + i * 16} -18 q14 18 0 36`} fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f * 0.4 - i)} />
          ))}
        </>
      );
      break;
    case 'magnify':
      g = (
        <>
          <line x1={14} y1={14} x2={42} y2={42} stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
          <circle cx={-6} cy={-6} r={28} fill="#e0f2fe" {...ST} />
        </>
      );
      break;
    case 'calendar':
      g = (
        <>
          <rect x={-40} y={-40} width={80} height={80} rx={10} fill="#fff" {...ST} />
          <path d="M-40 -16 V-30 a10 10 0 0 1 10 -10 H30 a10 10 0 0 1 10 10 V-16Z" fill={C.red} {...ST} />
          <Txt x={0} y={12} size={42}>
            {(Math.floor(f / 18) % 28) + 1}
          </Txt>
        </>
      );
      break;
    case 'lock':
      g = (
        <>
          <path d="M-18 -6 V-22 A18 18 0 0 1 18 -22 V-6" fill="none" {...ST} strokeWidth={9} />
          <rect x={-30} y={-6} width={60} height={46} rx={8} fill={C.yellow} {...ST} />
          <circle cx={0} cy={16} r={6} fill={C.ink} />
        </>
      );
      break;
    case 'flask':
      g = (
        <>
          <path d="M-14 -44 H14 V-12 L38 34 Q42 46 28 46 H-28 Q-42 46 -38 34 L-14 -12Z" fill="#a7f3d0" {...ST} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-10 + i * 10} cy={30 - ((f * 1.2 + i * 14) % 40)} r={4 + i} fill="#fff" stroke={C.ink} strokeWidth={2} />
          ))}
        </>
      );
      break;
    case 'check':
      g = (
        <>
          <circle r={34} fill={C.emerald} {...ST} />
          <path d="M-16 0 L-4 13 L18 -12" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
      break;
    case 'cross':
      g = (
        <>
          <circle r={34} fill={C.red} {...ST} />
          <path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
        </>
      );
      break;
    case 'star':
      g = <path d="M0 -40 L11 -13 L40 -11 L18 8 L25 37 L0 22 L-25 37 L-18 8 L-40 -11 L-11 -13Z" fill={C.yellow} {...ST} />;
      break;
    case 'pie':
      g = (
        <>
          <circle r={40} fill={C.blue} {...ST} />
          <path d="M0 0 L40 0 A40 40 0 0 0 0 -40Z" fill={C.yellow} {...ST} strokeWidth={4} />
          <path d="M0 0 L0 -40 A40 40 0 0 0 -35 20Z" fill={C.pink} {...ST} strokeWidth={4} />
        </>
      );
      break;
    case 'building':
      g = (
        <>
          <rect x={-50} y={-50} width={100} height={92} fill="#fff" {...ST} />
          <path d="M-60 -50 H60 L52 -78 H-52Z" fill={color ?? C.orange} {...ST} />
          <rect x={-12} y={8} width={24} height={34} fill={C.blue} {...ST} strokeWidth={3} />
          <rect x={-40} y={-34} width={22} height={22} fill="#bfe9ff" {...ST} strokeWidth={3} />
          <rect x={18} y={-34} width={22} height={22} fill="#bfe9ff" {...ST} strokeWidth={3} />
        </>
      );
      break;
    case 'group':
      g = (
        <>
          {[-34, 0, 34].map((dx, i) => (
            <g key={dx}>
              <circle cx={dx} cy={-14 + (i === 1 ? -8 : 0)} r={14} fill={['#fda4af', '#fde68a', '#a7f3d0'][i]} {...ST} strokeWidth={4} />
              <path d={`M${dx - 20} 26 Q${dx} ${-8 + (i === 1 ? -8 : 0)} ${dx + 20} 26Z`} fill={color ?? ['#f472b6', C.yellow, C.emerald][i]} {...ST} strokeWidth={4} />
            </g>
          ))}
        </>
      );
      break;
    case 'chart':
      g = (
        <>
          <rect x={-50} y={-44} width={100} height={88} rx={8} fill="#fff" {...ST} />
          {[0.4, 0.65, 0.95].map((hh, i) => {
            const k = 0.75 + 0.25 * Math.sin(f * 0.1 + i);
            return <rect key={i} x={-36 + i * 30} y={34 - 64 * hh * k} width={20} height={64 * hh * k} fill={[C.blue, C.yellow, C.emerald][i]} {...ST} strokeWidth={3} />;
          })}
        </>
      );
      break;
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{g}</g>;
};

export const Laptop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const cols = ['#34d399', C.yellow, '#60a5fa', C.pink, C.orange];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-80} y={-120} width={160} height={110} rx={8} fill="#0f172a" {...ST} />
      {cols.map((c, i) => (
        <rect key={i} x={-66} y={-106 + i * 18} width={30 + ((i * 37 + Math.floor(f / 6) * 13) % 70)} height={8} rx={4} fill={c} />
      ))}
      <path d="M-100 -10 H100 L88 6 H-88Z" fill="#cbd5e1" {...ST} />
    </g>
  );
};

export const Phone: React.FC<{x: number; y: number; s?: number; hue?: string}> = ({x, y, s = 1, hue = C.emerald}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-48} y={-90} width={96} height={180} rx={18} fill="#fff" {...ST} />
    <rect x={-38} y={-76} width={76} height={28} rx={8} fill={hue} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-38} y={-38 + i * 40} width={76} height={30} rx={8} fill={[C.yellow, C.pink, C.blue][i]} opacity={0.85} />
    ))}
    <circle cx={0} cy={76} r={5} fill={C.ink} />
  </g>
);
