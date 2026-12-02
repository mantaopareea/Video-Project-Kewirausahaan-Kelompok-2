import React from 'react';
import {
  Appear,
  Camera,
  Label,
  Rough,
  Sfx,
  Sparkle,
  ST,
  Txt,
  between,
  lerp,
  prog,
  useT,
} from '../kit';
import {
  Bunting,
  CAST,
  CROWD,
  Cart,
  Cloud,
  Ground,
  Icon,
  Mover,
  Person,
  Pillar,
  Roof,
  Sky,
  Stall,
  Walker,
} from '../art';
import {C} from '../theme';

/* ================================================================== */
/* SCENE 1 — Pembukaan: pasar ramai, dua toko, judul, pertanyaan       */
/* ================================================================== */
export const sfx01: Sfx[] = [
  {at: 4, name: 'pop'},
  {at: 6.6, name: 'pop', vol: 0.35},
  {at: 9.6, name: 'pop'},
  {at: 17, name: 'ding'},
];

const WALKS: [number, number, number, number][] = [
  [250, 1250, 150, 0],
  [800, 1800, 170, 40],
  [1200, 2150, 190, 80],
  [1700, 2700, 160, 20],
  [400, 1500, 210, 120],
  [1900, 2800, 200, 60],
  [2650, 3500, 180, 10],
  [100, 900, 140, 70],
];

export const S01: React.FC = () => {
  return (
    <>
      <Rough>
        <Camera
          keys={[
            {t: 0, x: 900, y: 540, z: 1},
            {t: 4, x: 1500, y: 540, z: 1},
            {t: 9, x: 2650, y: 560, z: 1.1},
            {t: 18, x: 2650, y: 540, z: 1},
          ]}
        >
          <Sky x0={-500} w={4800} />
          <Bunting x1={-300} x2={1500} y={150} />
          <Bunting x1={1500} x2={3300} y={150} />
          <Ground x0={-500} w={4800} />

          <Stall x={450} y={830} sign="SAYUR SEGAR" goods="veg">
            <Person x={450} y={830} {...CAST.pedagang} talk arms="wave" />
          </Stall>
          <Stall x={1000} y={830} sign="BUAH MANIS" a={C.orange} goods="fruit">
            <Person x={1000} y={830} {...CROWD[1]} talk arms="hold" phase={20} />
          </Stall>
          <Cart x={1560} y={830} label="BAKSO" />
          <Stall x={2000} y={830} sign="KAOS & KAIN" a={C.pink} goods="cloth" />

          {/* Toko A: ramai */}
          <Stall x={2400} y={830} w={460} sign="TOKO A" a={C.blue} goods="veg">
            <Person x={2400} y={830} {...CAST.raka} talk arms="wave" />
          </Stall>
          {[2230, 2320, 2490, 2570].map((cx, i) => (
            <Person key={cx} x={cx} y={875} s={0.9} {...CROWD[i + 2]} talk={i % 2 === 0} arms={i % 2 ? 'hold' : 'wave'} phase={i * 17} />
          ))}
          {/* Toko B: sepi */}
          <Stall x={3050} y={830} w={460} sign="TOKO B" a={C.blue} goods="veg" busy={false}>
            <Person x={3050} y={830} {...CAST.pedagang} shirt="#94a3b8" mood="sad" arms="shrug" sweat />
          </Stall>

          {WALKS.map(([a, b, per, off], i) => (
            <Walker key={i} from={a} to={b} y={890 + (i % 3) * 14} period={per} offset={off} s={0.85} {...CROWD[i % CROWD.length]} />
          ))}

          <Label at={6.6} out={17} x={2400} y={250} lines={['RAMAI']} size={44} bg={C.emerald} fg="#fff" />
          <Label at={7.2} out={17} x={3050} y={250} lines={['SEPI']} size={44} bg={C.orange} />
        </Camera>
      </Rough>

      {/* Judul besar */}
      <Label at={4} out={9.2} x={960} y={400} lines={['MARKET', 'SEGMENTATION']} size={130} bg={C.yellow} />
      {/* Pertanyaan */}
      <Label at={9.5} out={17} x={960} y={110} lines={['MARKET SEGMENTATION']} size={58} bg={C.emerald} fg="#fff" />
      <Label
        at={9.8}
        out={17}
        x={960}
        y={400}
        lines={['Mengapa ada startup yang mampu bertahan bertahun-tahun,', 'sementara yang lain gagal bahkan sebelum satu tahun?']}
        size={46}
        bg="#fff"
      />
      <Label at={17} x={960} y={420} lines={['MARKET', 'SEGMENTATION']} sub={['Segmentasi Pasar']} size={120} bg={C.yellow} />
    </>
  );
};

/* ================================================================== */
/* SCENE 2 — Tiga pilar: Passion, Team, Market Segmentation            */
/* ================================================================== */
export const sfx02: Sfx[] = [
  {at: 4.5, name: 'pop'},
  {at: 7, name: 'ding'},
  {at: 11, name: 'pop'},
  {at: 13.5, name: 'ding'},
  {at: 18, name: 'pop'},
  {at: 20.5, name: 'ding'},
  {at: 23, name: 'whoosh'},
  {at: 26.5, name: 'ding'},
  {at: 27.5, name: 'sparkle'},
];

export const S02: React.FC = () => {
  const t = useT();
  const P = [
    {cx: 520, color: C.emerald, at: 4.5, icon: 'heart' as const, lab: ['PASSION'], ls: 46},
    {cx: 960, color: C.blue, at: 11, icon: 'group' as const, lab: ['TEAM'], ls: 46},
    {cx: 1400, color: C.orange, at: 18, icon: 'pie' as const, lab: ['MARKET', 'SEGMENTATION'], ls: 34},
  ];
  const cheer = P.some((p) => between(t, p.at + 2.4, p.at + 4.6));
  return (
    <>
      <Rough>
        <Sky />
        <Ground />
        <rect x={240} y={800} width={1440} height={46} rx={10} fill="#cbd5e1" {...ST} />
        {P.map((p) => (
          <Pillar key={p.cx} cx={p.cx} color={p.color} p={prog(t, p.at, p.at + 2.5)}>
            <Icon kind={p.icon} x={p.cx} y={470} s={1.9} />
          </Pillar>
        ))}
        {t >= 22.5 && (
          <Appear at={22.5} from="down" dist={160}>
            <rect x={300} y={304} width={1320} height={28} rx={10} fill={C.yellow} {...ST} />
          </Appear>
        )}
        <Roof x1={300} x2={1620} y={304} h={150} at={24} />
        {[0, 1].map((i) => (
          <g key={i}>
            <Appear at={25.5 + i * 0.4}>
              <path d={`M${590 + i * 440} 600 h250`} stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
              <path d={`M${590 + i * 440 + 215} 580 l35 20 l-35 20 M${590 + i * 440 + 35} 580 l-35 20 l35 20`} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            </Appear>
          </g>
        ))}
        {/* tim pembangun */}
        <Person x={250} y={905} s={0.8} {...CAST.dimas} arms={cheer ? 'cheer' : 'hold'} phase={3} />
        <Person x={1700} y={905} s={0.8} {...CAST.nadia} arms={cheer ? 'cheer' : 'hold'} phase={11} flip />
        <Person x={1810} y={905} s={0.8} {...CAST.lia} arms={cheer ? 'cheer' : 'wave'} phase={7} flip />
        {P.map((p, i) => (
          <Appear key={i} at={p.at + 2.4} out={p.at + 3.6}>
            <Sparkle x={p.cx - 150} y={400} s={1.2} />
            <Sparkle x={p.cx + 150} y={430} s={1} phase={2} color={C.pink} />
          </Appear>
        ))}
      </Rough>

      {P.map((p) => (
        <Label key={p.cx} at={p.at + 2.4} x={p.cx} y={640} lines={p.lab} size={p.ls} bg="#fff" />
      ))}
      <Label at={1.5} x={960} y={70} lines={['3 FONDASI BISNIS']} size={48} bg={C.emerald} fg="#fff" />
      <Label at={27} x={960} y={930} lines={['SALING MENOPANG']} size={50} bg={C.yellow} />
    </>
  );
};

/* ================================================================== */
/* SCENE 3 — Passion: naik-turun perjalanan seorang entrepreneur       */
/* ================================================================== */
export const sfx03: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 8, name: 'ding'},
  {at: 13, name: 'whoosh', vol: 0.3},
  {at: 25, name: 'ding'},
  {at: 25.2, name: 'sparkle'},
  {at: 27.5, name: 'pop'},
  {at: 30, name: 'pop'},
  {at: 32.5, name: 'pop'},
];

export const S03: React.FC = () => {
  const t = useT();
  const hard = between(t, 13, 24);
  const mood = hard ? 'tired' : between(t, 24.5, 29) ? 'wow' : 'happy';
  const arms = t < 6 ? 'hold' : t < 13 ? 'wave' : hard ? 'shrug' : t < 29 ? 'hold' : 'cheer';
  return (
    <>
      <Rough>
        <Camera
          keys={[
            {t: 0, x: 960, y: 540, z: 1},
            {t: 12, x: 960, y: 540, z: 1},
            {t: 14.5, x: 800, y: 600, z: 1.35},
            {t: 23, x: 800, y: 600, z: 1.35},
            {t: 26, x: 960, y: 540, z: 1},
          ]}
        >
          <Sky />
          <Bunting x1={0} x2={1920} y={140} />
          <Ground />
          <Stall x={1560} y={830} w={380} sign="WARUNG SEBELAH" a={C.pink} goods="snack">
            <Person x={1560} y={830} {...CAST.pedagang} talk={t % 6 < 3} arms="wave" />
          </Stall>
          <Stall x={760} y={830} w={520} sign="TOKO RAKA" goods="veg" busy={!hard}>
            <Person
              x={760}
              y={830}
              {...CAST.raka}
              mood={mood}
              arms={arms}
              talk={between(t, 6, 12)}
              sweat={hard}
              holding={t >= 24.5 && t < 29 ? <Icon kind="paper" x={0} y={-8} s={0.6} /> : undefined}
            />
          </Stall>

          {/* pelanggan datang (awal) */}
          <Mover keys={[{t: 4.5, x: 1500}, {t: 8, x: 1050}, {t: 12.5, x: 1050}, {t: 15, x: 1900}]} y={880} s={0.9} {...CROWD[1]} arms="hold" talk={between(t, 8, 11)} />
          <Mover keys={[{t: 5.5, x: 1700}, {t: 9, x: 1170}, {t: 12.5, x: 1170}, {t: 15, x: 1900}]} y={885} s={0.9} {...CROWD[4]} arms="hold" />
          {/* lewat tanpa membeli (sepi) */}
          <Mover keys={[{t: 13, x: -100}, {t: 24, x: 2000}]} y={910} s={0.8} {...CROWD[2]} />
          <Mover keys={[{t: 15, x: 2000}, {t: 25, x: -100}]} y={915} s={0.8} {...CROWD[3]} />
          {/* pelanggan kembali */}
          <Mover keys={[{t: 25, x: 1900}, {t: 28, x: 1030}]} y={880} s={0.9} {...CROWD[0]} arms="hold" talk={t > 28} />
          <Mover keys={[{t: 26, x: 1950}, {t: 29, x: 1150}]} y={885} s={0.9} {...CROWD[5]} arms="hold" />

          <Appear at={8.4} out={11}>
            <Icon kind="coin" x={960} y={620} s={0.9} />
          </Appear>
          <Appear at={13} out={23.5}>
            <Cloud x={760} y={190} dark s={1.6} />
          </Appear>
          <Appear at={25}>
            <Icon kind="bulb" x={930} y={500} s={1.1} />
          </Appear>
        </Camera>
      </Rough>

      <Label at={1} x={960} y={100} lines={['PASSION: FONDASI YANG TIDAK BISA DITAWAR']} size={50} bg={C.yellow} />
      <Label at={25.5} x={1640} y={300} lines={['BELAJAR']} size={42} bg="#fff" />
      <Label at={27.8} x={1640} y={400} lines={['MEMPERBAIKI KESALAHAN']} size={42} bg="#fff" />
      <Label at={30.3} x={1640} y={500} lines={['BERTAHAN']} size={42} bg={C.emerald} fg="#fff" />
    </>
  );
};

/* ================================================================== */
/* SCENE 4 — Layar terbagi: Entrepreneur sejati vs tourist             */
/* ================================================================== */
export const sfx04: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 1.6, name: 'pop'},
  {at: 6.5, name: 'tick'},
  {at: 11, name: 'pop'},
  {at: 12.5, name: 'pop'},
  {at: 14, name: 'pop'},
  {at: 15, name: 'ding'},
  {at: 17, name: 'pop'},
  {at: 21.5, name: 'tick'},
  {at: 23, name: 'whoosh', vol: 0.3},
  {at: 23.5, name: 'pop'},
  {at: 27, name: 'pop'},
  {at: 33.5, name: 'ding'},
];

export const S04: React.FC = () => {
  const t = useT();
  const failing = between(t, 6.5, 11.5);
  const lMood = failing ? 'sad' : between(t, 11.5, 14) ? 'wow' : 'happy';
  const lArms = t < 6.5 ? 'hold' : failing ? 'shrug' : t < 15 ? 'hold' : t < 22 ? 'wave' : 'cheer';
  const tourX = t < 23 ? 1520 : lerp(1520, 2400, prog(t, 23, 30));
  const tMood = t < 21.5 ? 'happy' : t < 23 ? 'wow' : 'sad';
  const tArms = t < 21.5 ? 'up' : t < 23 ? 'shrug' : 'down';
  return (
    <>
      <Rough>
        <rect x={0} y={0} width={960} height={1080} fill="#d9f9e8" />
        <rect x={960} y={0} width={960} height={1080} fill="#ffe9d1" />
        <rect x={0} y={800} width={960} height={280} fill="#bfeedd" />
        <rect x={960} y={800} width={960} height={280} fill="#ffd9ad" />
        <line x1={960} y1={0} x2={960} y2={1080} stroke={C.ink} strokeWidth={8} strokeDasharray="24 16" />

        {/* Kiri: entrepreneur sejati */}
        <rect x={600} y={730} width={290} height={34} rx={8} fill="#a16207" {...ST} />
        <rect x={620} y={764} width={250} height={80} fill={C.wood} {...ST} />
        <Person x={420} y={880} s={1.05} {...CAST.raka} mood={lMood} arms={lArms} talk={between(t, 2, 6)} sweat={failing} />
        <Icon kind="box" x={745} y={690} s={1.5} />
        <Appear at={6.5} out={8.6}>
          <Icon kind="cross" x={745} y={590} s={1.2} />
        </Appear>
        <Appear at={8.8} out={11.2}>
          <Icon kind="magnify" x={640} y={600} s={1.3} />
        </Appear>
        <Appear at={11} out={15}>
          <Icon kind="bulb" x={420} y={470} s={1.2} />
        </Appear>
        <Appear at={15}>
          <Icon kind="check" x={745} y={590} s={1.2} />
        </Appear>
        <Appear at={22} out={26}>
          <Sparkle x={560} y={450} s={1.3} />
          <Sparkle x={300} y={500} s={1} phase={2} color={C.pink} />
        </Appear>

        {/* Kanan: entrepreneurial tourist */}
        <Stall x={1230} y={830} w={300} sign="TOKO" a={C.orange} goods="snack" busy={t < 23} />
        <Person x={tourX} y={880} s={1.05} {...CAST.tourist} mood={tMood} arms={tArms} walk={between(t, 23, 30)} sweat={between(t, 21.5, 23)} />
        <Appear at={2.5} out={21}>
          <Sparkle x={1640} y={520} s={1.4} />
          <Sparkle x={1400} y={470} s={1} phase={3} color={C.pink} />
        </Appear>
        <Appear at={17} out={21.5}>
          <Icon kind="star" x={1700} y={640} s={1.3} />
        </Appear>
        <Appear at={21.5} out={25}>
          <Cloud x={1520} y={380} dark s={1.3} />
        </Appear>
        <Circle t={t} />

        <g>
          <circle cx={960} cy={540} r={50} fill={C.yellow} {...ST} />
        </g>
      </Rough>

      <Txt x={960} y={542} size={44}>
        VS
      </Txt>
      <Label at={1.5} x={480} y={110} lines={['ENTREPRENEUR SEJATI']} size={46} bg={C.emerald} fg="#fff" />
      <Label at={1.9} x={1440} y={110} lines={['ENTREPRENEURIAL TOURIST']} size={46} bg={C.orange} />

      <Label at={11} x={480} y={250} lines={['Belajar dari kegagalan']} size={36} bg="#fff" />
      <Label at={12.5} x={480} y={330} lines={['Rendah hati']} size={36} bg="#fff" />
      <Label at={14} x={480} y={410} lines={['Tetap bertahan']} size={36} bg="#fff" />

      <Label at={17} x={1440} y={250} lines={['Hanya tertarik sisi menarik']} size={36} bg="#fff" />
      <Label at={21.8} x={1440} y={330} lines={['Mudah mundur']} size={36} bg="#fff" />
      <Label at={24.5} x={1440} y={410} lines={['Enggan keluar zona nyaman']} size={36} bg="#fff" />
      <Label at={28} x={1230} y={540} lines={['TUTUP']} size={40} bg={C.red} fg="#fff" />

      <Label at={27} x={1180} y={960} lines={['KESIAPAN MENJALANI PROSES']} size={46} bg={C.yellow} />
      <Label at={33.5} x={960} y={540} lines={['SELANJUTNYA: TEAM']} size={90} bg={C.blue} fg="#fff" />
    </>
  );
};

/** Garis proses ke atas (dekorasi kecil di sisi kiri: panah evaluasi). */
const Circle: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, 9, 16);
  return (
    <path
      d="M560 640 A110 110 0 1 1 330 600"
      fill="none"
      stroke={C.emerald}
      strokeWidth={10}
      strokeLinecap="round"
      strokeDasharray="14 14"
      opacity={p > 0 && t < 22 ? 0.9 : 0}
    />
  );
};
