import React from 'react';
import {
  Appear,
  Camera,
  Label,
  Rough,
  Sfx,
  Sparkle,
  ST,
  Tag,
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
  Desk,
  Ground,
  Icon,
  Laptop,
  Mover,
  Office,
  Person,
  Phone,
  Sky,
  Stall,
} from '../art';
import {C} from '../theme';

/* ================================================================== */
/* SCENE 5 — Team: satu orang kewalahan, lalu tim membagi tugas         */
/* ================================================================== */
export const sfx05: Sfx[] = [
  {at: 4.5, name: 'pop'},
  {at: 6.5, name: 'pop'},
  {at: 8, name: 'pop'},
  {at: 10.5, name: 'pop'},
  {at: 16.3, name: 'whoosh', vol: 0.4},
  {at: 19.2, name: 'ding'},
  {at: 21, name: 'pop'},
  {at: 23, name: 'sparkle'},
];

const TASKS = [
  {k: 'PRODUK', bg: C.blue, fg: '#fff', at: 4.5, a: 3.6, tx: 960, ty: 400},
  {k: 'KEUANGAN', bg: C.yellow, fg: C.ink, at: 6.5, a: 0.3, tx: 540, ty: 330},
  {k: 'PEMASARAN', bg: C.pink, fg: C.ink, at: 8, a: 1.7, tx: 540, ty: 430},
  {k: 'PELANGGAN', bg: C.orange, fg: C.ink, at: 10.5, a: 5.0, tx: 1380, ty: 400},
];

export const S05: React.FC = () => {
  const t = useT();
  const arrive = prog(t, 16.3, 19);
  const move = prog(t, 16.6, 19.4);
  const overwhelmed = between(t, 10, 16.3);
  const liaX = lerp(-200, 560, arrive);
  const nadX = lerp(2120, 1380, arrive);
  const sp = 0.5 + Math.min(1, Math.max(0, (t - 4) / 10)) * 1.1;
  const celebrate = t >= 23;
  return (
    <>
      <Rough>
        <Office />
        <Person
          x={960}
          y={880}
          {...CAST.dimas}
          mood={overwhelmed ? 'tired' : 'happy'}
          arms={t < 4.5 ? 'type' : overwhelmed ? 'shrug' : t < 16.3 ? 'hold' : celebrate ? 'cheer' : 'type'}
          sweat={overwhelmed}
        />
        <Desk cx={960} w={440} />
        <Laptop x={960} y={790} s={0.9} />

        {/* kertas beterbangan saat kewalahan */}
        {overwhelmed &&
          [0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${520 + i * 160} ${((t * 150 + i * 190) % 760) + 60}) rotate(${Math.sin(t * 3 + i) * 25})`}>
              <Icon kind="paper" x={0} y={0} s={0.6} />
            </g>
          ))}

        <Person
          x={liaX}
          y={880}
          {...CAST.lia}
          walk={arrive > 0 && arrive < 1}
          arms={celebrate ? 'cheer' : arrive >= 1 ? 'hold' : 'down'}
          holding={arrive >= 1 ? <Icon kind="mega" x={0} y={-10} s={0.5} /> : undefined}
          talk={arrive >= 1 && t < 22}
        />
        <Person
          x={nadX}
          y={880}
          {...CAST.nadia}
          flip
          walk={arrive > 0 && arrive < 1}
          arms={celebrate ? 'cheer' : arrive >= 1 ? 'hold' : 'down'}
          holding={arrive >= 1 ? <Icon kind="heart" x={0} y={-6} s={0.45} /> : undefined}
        />
        {celebrate && (
          <>
            <Sparkle x={700} y={330} s={1.4} />
            <Sparkle x={1220} y={300} s={1.2} phase={2} color={C.pink} />
            <Sparkle x={960} y={240} s={1.6} phase={4} color={C.orange} />
          </>
        )}
      </Rough>

      {TASKS.map((k) => {
        const ang = k.a + t * sp;
        const ox = 960 + 480 * Math.cos(ang);
        const oy = 470 + 190 * Math.sin(ang);
        return (
          <Appear key={k.k} at={k.at}>
            <Tag x={lerp(ox, k.tx, move)} y={lerp(oy, k.ty, move)} text={k.k} bg={k.bg} fg={k.fg} size={34} />
          </Appear>
        );
      })}
      <Label at={1} x={960} y={90} lines={['TEAM']} size={64} bg={C.blue} fg="#fff" />
      <Label at={21} x={960} y={190} lines={['TEAMWORK MAKES BUSINESS STRONGER']} size={54} bg={C.yellow} />
    </>
  );
};

/* ================================================================== */
/* SCENE 6 — Model 3H: Hacker, Hustler, Hipster                         */
/* ================================================================== */
export const sfx06: Sfx[] = [
  {at: 1.5, name: 'pop'},
  {at: 7, name: 'pop'},
  {at: 12, name: 'pop'},
  {at: 17.5, name: 'pop'},
  {at: 22.5, name: 'whoosh', vol: 0.4},
  {at: 24, name: 'ding'},
  {at: 24.2, name: 'sparkle'},
];

export const S06: React.FC = () => {
  const t = useT();
  const active = between(t, 7, 12) ? 0 : between(t, 12, 17.5) ? 1 : between(t, 17.5, 22.5) ? 2 : -1;
  const conv = prog(t, 22.5, 24.5);
  const zones = [
    {cx: 360, c: '#cfe9ff'},
    {cx: 960, c: '#ffd6ea'},
    {cx: 1560, c: '#ffe2c2'},
  ];
  const fade = 1 - conv;
  const swatch = [C.emerald, C.yellow, C.orange, C.blue, C.pink];
  const px = [lerp(360, 700, conv), lerp(960, 960, conv), lerp(1560, 1220, conv)];
  const cheer = t > 24.5;
  return (
    <>
      <Rough>
        <Office />
        <g opacity={fade}>
          {zones.map((z) => (
            <rect key={z.cx} x={z.cx - 280} y={250} width={560} height={600} rx={44} fill={z.c} opacity={0.75} {...ST} strokeDasharray="22 14" />
          ))}
        </g>

        {/* Persons */}
        <Person x={px[0]} y={880} {...CAST.dimas} arms={cheer ? 'cheer' : 'type'} />
        <Person x={px[1]} y={880} {...CAST.lia} arms={cheer ? 'cheer' : 'point'} talk={active === 1} />
        <Person x={px[2]} y={880} {...CAST.nadia} arms={cheer ? 'cheer' : 'hold'} flip />

        <g opacity={fade}>
          {/* Hacker */}
          <Desk cx={360} w={420} />
          <Laptop x={360} y={790} s={1.1} />
          <Phone x={560} y={680} s={0.9} hue={C.blue} />
          {/* Hustler */}
          <Desk cx={960} w={420} />
          <Icon kind="mega" x={800} y={730} s={1.2} />
          <Icon kind="chart" x={1090} y={700} s={1.5} />
          <Person x={1200} y={880} s={0.8} {...CROWD[1]} arms="hold" talk={active === 1} flip />
          {/* Hipster */}
          <Desk cx={1560} w={420} />
          <rect x={1420} y={290} width={300} height={190} rx={14} fill="#fff" {...ST} />
          {swatch.map((c, i) => (
            <circle key={i} cx={1460 + i * 56} cy={330} r={18 + Math.sin(t * 3 + i) * 2} fill={c} {...ST} strokeWidth={3} />
          ))}
          <rect x={1450} y={370} width={110} height={90} rx={8} fill="#e0f2fe" {...ST} strokeWidth={3} />
          <rect x={1580} y={370} width={110} height={40} rx={8} fill={C.mint} {...ST} strokeWidth={3} />
          <rect x={1580} y={420} width={110} height={40} rx={8} fill="#fde68a" {...ST} strokeWidth={3} />
          <Phone x={1380} y={690} s={0.8} hue={C.orange} />
        </g>

        {/* sorot: redupkan zona yang tidak aktif */}
        {active >= 0 &&
          zones.map((z, i) =>
            i !== active ? <rect key={z.cx} x={z.cx - 300} y={230} width={600} height={720} fill={C.ink} opacity={0.4} /> : null,
          )}

        {/* produk utuh */}
        {t >= 23.2 && (
          <Appear at={23.2}>
            <Phone x={960} y={520} s={2.6} hue={C.emerald} />
            <Sparkle x={700} y={380} s={1.4} />
            <Sparkle x={1240} y={420} s={1.2} phase={2} color={C.pink} />
          </Appear>
        )}
      </Rough>

      <Label at={1.5} x={960} y={90} lines={['MODEL 3H']} size={64} bg={C.yellow} />
      <Label at={7} out={22.2} x={360} y={190} lines={['HACKER –', 'PRODUK DAN TEKNOLOGI']} size={30} bg={C.blue} fg="#fff" />
      <Label at={12} out={22.2} x={960} y={190} lines={['HUSTLER –', 'BISNIS DAN PEMASARAN']} size={30} bg={C.pink} />
      <Label at={17.5} out={22.2} x={1560} y={170} lines={['HIPSTER –', 'DESAIN DAN', 'PENGALAMAN PENGGUNA']} size={28} bg={C.orange} />
      <Appear at={23.6} from="left" dist={400}>
        <Tag x={560} y={330} text="KODE" bg={C.blue} fg="#fff" size={36} />
      </Appear>
      <Appear at={23.9} from="right" dist={400}>
        <Tag x={1360} y={330} text="DESAIN" bg={C.orange} size={36} />
      </Appear>
      <Appear at={24.2} from="up" dist={300}>
        <Tag x={960} y={260} text="BISNIS" bg={C.pink} size={36} />
      </Appear>
      <Label at={25} x={960} y={190} lines={['PRODUK STARTUP']} size={52} bg={C.emerald} fg="#fff" />
    </>
  );
};

/* ================================================================== */
/* SCENE 7 — Definisi Market Segmentation & High Yield Segment          */
/* ================================================================== */
export const sfx07: Sfx[] = [
  {at: 4.3, name: 'pop'},
  {at: 6.3, name: 'pop', vol: 0.4},
  {at: 6.9, name: 'pop', vol: 0.4},
  {at: 7.5, name: 'pop', vol: 0.4},
  {at: 8.1, name: 'pop', vol: 0.4},
  {at: 13.3, name: 'ding'},
  {at: 13.5, name: 'sparkle'},
  {at: 21, name: 'pop'},
];

const GROUPS = [
  {cx: 300, c: C.pink, tag: 'SAYURAN'},
  {cx: 740, c: C.blue, tag: 'MAKANAN'},
  {cx: 1180, c: C.yellow, tag: 'PAKAIAN'},
  {cx: 1620, c: C.emerald, tag: 'KEBUTUHAN LAIN'},
];

export const S07: React.FC = () => {
  const t = useT();
  return (
    <>
      <Rough>
        <Camera
          keys={[
            {t: 0, x: 300, y: 700, z: 2.4},
            {t: 1.5, x: 300, y: 700, z: 2.4},
            {t: 5, x: 960, y: 540, z: 1},
          ]}
        >
          <Sky x0={-500} w={2900} />
          <Bunting x1={-300} x2={1000} y={140} />
          <Bunting x1={1000} x2={2200} y={140} />
          <Ground x0={-500} w={2900} />

          {/* zona segmen */}
          {GROUPS.map((g, i) => (
            <Appear key={g.tag} at={6.3 + i * 0.6}>
              <rect x={g.cx - 215} y={290} width={430} height={650} rx={40} fill={g.c} opacity={0.3} />
              <rect x={g.cx - 215} y={290} width={430} height={650} rx={40} fill="none" stroke={g.c} strokeWidth={8} strokeDasharray="26 14" />
            </Appear>
          ))}

          <Stall x={300} y={830} w={380} sign="SAYUR SEGAR" goods="veg" />
          <Cart x={740} y={830} label="MAKANAN" />
          <Stall x={1180} y={830} w={380} sign="PAKAIAN" a={C.pink} goods="cloth" />
          <Stall x={1620} y={830} w={380} sign="SERBA ADA" a={C.orange} goods="snack" />

          {/* pelanggan dengan kebutuhan berbeda */}
          {GROUPS.map((g, i) => (
            <React.Fragment key={g.tag}>
              <Person x={g.cx - 90} y={890} s={0.85} {...CROWD[i * 2]} arms="hold" talk={(t + i) % 4 < 2} phase={i * 13} />
              <Person x={g.cx + 90} y={895} s={0.85} {...CROWD[i * 2 + 1]} arms={i % 2 ? 'wave' : 'hold'} phase={i * 9 + 5} flip />
            </React.Fragment>
          ))}

          {/* dim non-target */}
          {[0, 2, 3].map((i) => (
            <Appear key={i} at={13} from="fade">
              <rect x={GROUPS[i].cx - 215} y={290} width={430} height={650} rx={40} fill={C.ink} opacity={0.5} />
            </Appear>
          ))}
          <Appear at={13.5} origin="center bottom">
            <g transform="translate(740 400)">
              <Icon kind="star" x={0} y={0} s={2} />
            </g>
          </Appear>

          <Mover keys={[{t: 19, x: -100}, {t: 22, x: 1010}]} y={900} s={0.9} {...CAST.raka} restFlip arms="point" />
        </Camera>
      </Rough>

      <Label at={4.3} x={960} y={85} lines={['MARKET SEGMENTATION']} size={58} bg={C.emerald} fg="#fff" />
      <Label
        at={9.2}
        out={12.8}
        x={960}
        y={205}
        lines={['Membagi pasar luas menjadi kelompok yang lebih kecil', 'berdasarkan karakteristik dan kebutuhan spesifik']}
        size={36}
        bg="#fff"
      />
      {GROUPS.map((g, i) => (
        <Label key={g.tag} at={7 + i * 0.6} x={g.cx} y={330} lines={[g.tag]} size={28} bg="#fff" />
      ))}
      <Label
        at={13.3}
        x={960}
        y={205}
        lines={['HIGH YIELD SEGMENT']}
        sub={['Potensi paling tinggi, jadi target utama perusahaan']}
        size={56}
        bg={C.yellow}
      />
      <Label at={21} x={1380} y={700} lines={['TARGET UTAMA']} size={40} bg={C.emerald} fg="#fff" />
    </>
  );
};

/* ================================================================== */
/* SCENE 8 — Enam langkah segmentasi (Step 0 - Step 5)                  */
/* ================================================================== */
export const sfx08: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 4.6, name: 'pop'},
  {at: 7.7, name: 'pop'},
  {at: 10.2, name: 'pop'},
  {at: 13, name: 'pop'},
  {at: 16.4, name: 'pop'},
  {at: 20.9, name: 'pop'},
  {at: 24, name: 'sparkle'},
  {at: 25, name: 'ding'},
];

const XS = [200, 500, 800, 1100, 1400, 1700];
const YS = [720, 560, 720, 560, 720, 560];
const TS = [4.6, 7.7, 10.2, 13, 16.4, 20.9];
const NAMES = [
  ['Passion'],
  ['Ide umum'],
  ['Industri'],
  ['End-user'],
  ['Tugas / kebutuhan', 'end-user'],
  ['Spesialisasi', 'pengguna'],
];
const NODE_COL = [C.red, C.yellow, C.orange, C.blue, C.emerald, C.pink];

export const S08: React.FC = () => {
  const t = useT();
  // posisi karakter penjelajah
  let idx = 0;
  TS.forEach((k, i) => {
    if (t >= k - 1.2) idx = i;
  });
  const prev = Math.max(0, idx - 1);
  const m = idx === 0 ? 1 : prog(t, TS[idx] - 1.2, TS[idx] - 0.1);
  const cx = lerp(XS[prev], XS[idx], idx === 0 ? 1 : m);
  const cy = lerp(YS[prev], YS[idx], idx === 0 ? 1 : m) + 95;
  const moving = idx > 0 && m < 1 && t >= TS[idx] - 1.2;
  const done = t >= 24;

  return (
    <>
      <Rough>
        <Sky />
        <Ground />
        {/* jalur dasar */}
        {XS.slice(0, -1).map((x, i) => (
          <path key={i} d={`M${x} ${YS[i]} C${x + 150} ${YS[i]}, ${XS[i + 1] - 150} ${YS[i + 1]}, ${XS[i + 1]} ${YS[i + 1]}`} fill="none" stroke="#fff" strokeWidth={16} strokeDasharray="4 22" strokeLinecap="round" />
        ))}
        {/* jalur menyala bergerak */}
        {XS.slice(0, -1).map((x, i) => {
          const p = prog(t, TS[i + 1] - 1.3, TS[i + 1] - 0.2);
          return (
            <path key={i} d={`M${x} ${YS[i]} C${x + 150} ${YS[i]}, ${XS[i + 1] - 150} ${YS[i + 1]}, ${XS[i + 1]} ${YS[i + 1]}`} fill="none" stroke={C.emerald} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
          );
        })}

        {XS.map((x, i) => {
          const lit = t >= TS[i];
          const pulse = lit && t < TS[i] + 1.2 ? 1 + 0.12 * Math.sin((t - TS[i]) * 12) : 1;
          return (
            <g key={i}>
              <g transform={`translate(${x} ${YS[i]}) scale(${pulse})`}>
                <circle r={52} fill={lit ? NODE_COL[i] : '#fff'} {...ST} />
                <Txt x={0} y={3} size={58} color={lit ? '#fff' : '#94a3b8'} stroke={lit ? C.ink : undefined}>
                  {i}
                </Txt>
              </g>
            </g>
          );
        })}

        {/* ilustrasi tiap langkah */}
        <Appear at={TS[0]}><Icon kind="heart" x={XS[0]} y={YS[0] - 180} s={1.7} /></Appear>
        <Appear at={TS[1]}><Icon kind="bulb" x={XS[1]} y={YS[1] - 180} s={1.7} /></Appear>
        <Appear at={TS[2]}><Icon kind="building" x={XS[2]} y={YS[2] - 170} s={1.6} /></Appear>
        <Appear at={TS[3]}>
          <Person x={XS[3]} y={YS[3] - 100} s={0.5} {...CROWD[3]} arms="wave" />
        </Appear>
        <Appear at={TS[4]}><Icon kind="paper" x={XS[4]} y={YS[4] - 180} s={1.6} /><Icon kind="check" x={XS[4] + 52} y={YS[4] - 130} s={0.7} /></Appear>
        <Appear at={TS[5]}>
          {[-70, 0, 70].map((dx, i) => (
            <Person key={dx} x={XS[5] + dx} y={YS[5] - 100} s={0.38} {...CROWD[i + 4]} arms={i === 1 ? 'wave' : 'down'} phase={i * 8} />
          ))}
        </Appear>

        {/* penjelajah */}
        <Person x={cx} y={cy} s={0.46} {...CAST.raka} walk={moving} arms={done ? 'cheer' : 'down'} flip={false} />
      </Rough>

      <Label at={1} x={960} y={100} lines={['ENAM LANGKAH SEGMENTASI PASAR']} size={52} bg={C.emerald} fg="#fff" />
      {XS.map((x, i) => (
        <Label key={i} at={TS[i]} x={x} y={YS[i] + 185} lines={[`STEP ${i}`]} sub={NAMES[i]} size={34} bg="#fff" />
      ))}
      <Label at={25} x={1250} y={985} lines={['DARI PASSION SAMPAI PENGGUNA TARGET']} size={42} bg={C.yellow} />
    </>
  );
};
