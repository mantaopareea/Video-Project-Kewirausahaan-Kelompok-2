import React from 'react';
import {Appear, Bubble, Label, Rough, Sfx, Sparkle, ST, Tag, Txt, between, lerp, prog, useT} from '../kit';
import {
  Bunting,
  CAST,
  CROWD,
  Cloud,
  Desk,
  Ground,
  Icon,
  Office,
  Person,
  Pillar,
  Roof,
  Sky,
  Stall,
} from '../art';
import {C} from '../theme';

/* ================================================================== */
/* SCENE 9 — Empat teknik market segmentation                           */
/* ================================================================== */
export const sfx09: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 4.8, name: 'whoosh', vol: 0.4},
  {at: 5.2, name: 'pop'},
  {at: 11.3, name: 'pop'},
  {at: 18.3, name: 'pop'},
  {at: 24.5, name: 'pop'},
  {at: 29, name: 'ding'},
];

const T9 = [4.8, 11.3, 18.3, 24.5, 99];
const RAIL = ['1  Mulai dari passion', '2  Waspadai ide terlalu jelas', '3  Jangan buru-buru gabung segmen', '4  Market Segmentation Matrix'];

export const S09: React.FC = () => {
  const t = useT();
  const shrink = prog(t, 4.5, 5.6);
  const rows = [
    [2, 1, 2],
    [1, 2, 1],
    [3, 3, 3],
    [2, 2, 1],
  ];
  return (
    <>
      <Rough>
        <Office />
        <Person x={lerp(420, 190, shrink)} y={lerp(880, 940, shrink)} s={lerp(1, 0.6, shrink)} {...CAST.raka} arms={t < 4.8 ? 'hold' : 'wave'} talk={t < 4.8 && t % 3 < 1.5} mood={between(t, 3, 4.8) ? 'wow' : 'happy'} />
        {t < 5.5 && <Desk cx={420} w={380} />}
        {t < 5.5 && (
          <>
            <Icon kind="paper" x={330} y={770} s={0.8} />
            <Icon kind="paper" x={470} y={760} s={0.8} />
          </>
        )}
        <Bubble at={1} out={4.8} x={900} y={400} w={560} h={300} tail={-250}>
          <Icon kind="group" x={720} y={400} s={1.3} color={C.pink} />
          <Icon kind="group" x={900} y={400} s={1.3} color={C.blue} />
          <Icon kind="group" x={1080} y={400} s={1.3} color={C.emerald} />
        </Bubble>

        {/* panggung teknik */}
        <Appear at={4.8} from="right" dist={400}>
          <rect x={700} y={190} width={1160} height={720} rx={40} fill="#fff" {...ST} />
        </Appear>

        {/* T1: mulai dari passion, cari subsegmen kecil */}
        <Appear at={T9[0] + 0.5} out={T9[1]} from="fade">
          <Icon kind="heart" x={860} y={330} s={1.8} />
          {[
            [1350, 330],
            [1450, 470],
            [1500, 620],
            [1350, 740],
            [1680, 520],
          ].map(([x, y], i) => (
            <line key={i} x1={1090} y1={520} x2={x} y2={y} stroke={C.ink} strokeWidth={5} />
          ))}
          <circle cx={1090} cy={520} r={70} fill={C.yellow} {...ST} />
          <Txt x={1090} y={522} size={48}>IDE</Txt>
          {[
            [1350, 330],
            [1450, 470],
            [1500, 620],
            [1350, 740],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={38} fill={[C.pink, C.blue, C.mint, C.orange][i]} {...ST} />
          ))}
          <circle cx={1680} cy={520} r={52} fill={C.emerald} {...ST} />
        </Appear>
        <Appear at={T9[0] + 5} out={T9[1]}>
          <Icon kind="star" x={1680} y={520} s={1.2} />
        </Appear>

        {/* T2: ide populer sudah penuh pesaing */}
        <Appear at={T9[1] + 0.5} out={T9[2]} from="fade">
          <Icon kind="bulb" x={960} y={520} s={2.4} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Appear key={i} at={T9[1] + 1.5 + i * 0.5}>
              <Stall x={1260 + (i % 3) * 190} y={i < 3 ? 600 : 860} w={380} s={0.45} sign="TOKO" a={[C.blue, C.pink, C.orange][i % 3]} goods="snack" />
            </Appear>
          ))}
        </Appear>

        {/* T3: dua kelompok yang tampak mirip */}
        <Appear at={T9[2] + 0.5} out={T9[3]} from="fade">
          {[1000, 1580].map((gx, gi) => (
            <g key={gx}>
              {[-70, 0, 70].map((dx, i) => (
                <Person key={dx} x={gx + dx} y={870} s={0.5} {...CROWD[2]} shirt={C.blue} arms={i === 1 ? 'wave' : 'down'} phase={gi * 9 + i * 5} />
              ))}
            </g>
          ))}
          <rect x={1230} y={640} width={110} height={12} rx={6} fill={C.ink} />
          <rect x={1230} y={672} width={110} height={12} rx={6} fill={C.ink} />
        </Appear>
        <Appear at={T9[2] + 2.2} out={T9[3]}>
          <Bubble at={0} x={1000} y={560} w={150} h={110} tail={0}>
            <Icon kind="coin" x={1000} y={560} s={0.9} />
          </Bubble>
        </Appear>
        <Appear at={T9[2] + 2.8} out={T9[3]}>
          <Bubble at={0} x={1580} y={560} w={150} h={110} tail={0}>
            <Icon kind="heart" x={1580} y={565} s={0.8} />
          </Bubble>
        </Appear>

        {/* T4: matriks */}
        <Appear at={T9[3] + 0.4} from="fade">
          <rect x={770} y={300} width={970} height={80} rx={14} fill={C.deep} />
          {['Segmen', 'Kriteria 1', 'Kriteria 2', 'Kriteria 3'].map((h, i) => (
            <Txt key={h} x={[870, 1090, 1330, 1570][i]} y={340} size={32} color="#fff">{h}</Txt>
          ))}
        </Appear>
        {rows.map((r, ri) => (
          <Appear key={ri} at={T9[3] + 1 + ri * 0.7} from="left" dist={120}>
            <rect x={770} y={390 + ri * 100} width={970} height={90} rx={14} fill={ri === 2 && t > 29 ? C.mint : '#f1f5f9'} stroke={ri === 2 && t > 29 ? C.emerald : '#cbd5e1'} strokeWidth={ri === 2 && t > 29 ? 8 : 3} />
            <Txt x={870} y={435 + ri * 100} size={32}>{`Segmen ${'ABCD'[ri]}`}</Txt>
            {r.map((v, ci) =>
              [0, 1, 2].map((d) => (
                <circle key={`${ci}-${d}`} cx={[1090, 1330, 1570][ci] - 44 + d * 44} cy={435 + ri * 100} r={15} fill={d < v ? [C.blue, C.yellow, C.emerald][ci] : '#fff'} {...ST} strokeWidth={3} />
              )),
            )}
          </Appear>
        ))}
        <Appear at={29}>
          <Icon kind="star" x={1810} y={690} s={1.1} />
        </Appear>
      </Rough>

      <Label at={1.2} x={960} y={90} lines={['TEKNIK MARKET SEGMENTATION']} size={50} bg={C.emerald} fg="#fff" />
      {RAIL.map((r, i) => {
        const active = t >= T9[i] && t < T9[i + 1];
        return (
          <Appear key={i} at={T9[0] + i * 0.25} from="left" dist={300}>
            <rect x={60} y={215 + i * 150} width={600} height={120} rx={26} fill={active ? C.yellow : '#ffffffcc'} {...ST} />
            <Txt x={90} y={275 + i * 150} size={r.length > 28 ? 28 : 32} anchor="start">{r}</Txt>
          </Appear>
        );
      })}
      <Label at={T9[0] + 5.2} out={T9[1]} x={1280} y={840} lines={['SUBSEGMEN KECIL', 'SESUAI KEAHLIAN']} size={32} bg={C.yellow} />
      <Label at={T9[1] + 4} out={T9[2]} x={1480} y={290} lines={['PESAINGAN SUDAH BANYAK', 'JENUH ATAU BELUM TERGALI?']} size={30} bg={C.orange} />
      <Label at={T9[2] + 0.8} out={T9[3]} x={1280} y={290} lines={['TAMPAK MIRIP,', 'KEBUTUHAN BERBEDA']} size={36} bg={C.blue} fg="#fff" />
      <Label at={T9[2] + 3.6} out={T9[3]} x={1280} y={800} lines={['Perbedaan kecil = peluang bisnis']} size={34} bg={C.mint} />
      <Label at={T9[3] + 0.5} x={1255} y={250} lines={['MARKET SEGMENTATION MATRIX']} size={36} bg={C.deep} fg="#fff" />
      <Label at={29} x={1255} y={840} lines={['PALING POTENSIAL']} size={44} bg={C.emerald} fg="#fff" />
    </>
  );
};

/* ================================================================== */
/* SCENE 10 — Riset pasar: 3 prinsip + 2 fungsi hipotesis               */
/* ================================================================== */
export const sfx10: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 4.2, name: 'pop'},
  {at: 6.4, name: 'pop'},
  {at: 8, name: 'tick'},
  {at: 12.9, name: 'pop'},
  {at: 17.9, name: 'pop'},
  {at: 25.6, name: 'ding'},
  {at: 27.7, name: 'pop'},
  {at: 32.2, name: 'pop'},
  {at: 33.5, name: 'sparkle'},
];

const R10 = [6.4, 12.9, 17.9, 27.7, 32.2];
const PILLS = ['Multi-dimensional', 'Continuous', 'Non-tradable', 'Hypothesis Validator', 'Hypothesis Generator'];
const PILL_COL = [C.pink, C.blue, C.orange, C.emerald, C.yellow];
const PILL_RANGE: [number, number][] = [
  [6.4, 12.9],
  [12.9, 17.9],
  [17.9, 25.4],
  [27.7, 32.2],
  [32.2, 42],
];

export const S10: React.FC = () => {
  const t = useT();
  const talkA = t < 6 && t % 3 < 1.5;
  return (
    <>
      <Rough>
        <Sky />
        <Bunting x1={0} x2={940} y={190} />
        <Ground />
        <Stall x={300} y={830} w={420} sign="PASAR" goods="veg" />
        <Person x={470} y={890} {...CROWD[1]} talk={talkA} arms="hold" />
        <Person x={720} y={890} {...CAST.researcher} flip talk={t < 6 && !talkA} arms={t > 4 ? 'type' : 'hold'} holding={<Icon kind="paper" x={0} y={-10} s={0.55} />} />
        <Bubble at={1} out={2.6} x={720} y={420} lines={['?']} size={48} tail={-20} w={120} h={90} />
        <Bubble at={2.8} out={4.2} x={470} y={440} tail={20} w={130} h={100}>
          <Icon kind="heart" x={470} y={444} s={0.7} />
        </Bubble>
        <Appear at={4.2}>
          <Icon kind="magnify" x={840} y={560} s={1.2} />
          <Icon kind="chart" x={880} y={700} s={1.3} />
        </Appear>

        {/* panggung konsep */}
        <Appear at={5.5} from="right" dist={500}>
          <rect x={960} y={200} width={900} height={700} rx={40} fill="#fff" {...ST} />
        </Appear>

        {/* Multi-dimensional */}
        <Appear at={R10[0] + 0.3} out={R10[1]} from="fade">
          <Person x={1410} y={860} s={0.8} {...CROWD[4]} arms="hold" />
        </Appear>
        {['RASIONAL', 'EMOSIONAL', 'EKONOMI', 'SOSIAL', 'BUDAYA'].map((k, i) => {
          const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + t * 0.2;
          return (
            <Appear key={k} at={8 + i * 0.8} out={R10[1]}>
              <Tag x={1410 + 270 * Math.cos(a)} y={520 + 200 * Math.sin(a)} text={k} bg={PILL_COL[i]} size={30} />
            </Appear>
          );
        })}

        {/* Continuous */}
        <Appear at={R10[1] + 0.5} out={R10[2]} from="fade">
          {[1130, 1410, 1690].map((cx, i) => (
            <Appear key={cx} at={R10[1] + 0.8 + i}>
              <Icon kind="calendar" x={cx} y={460} s={1.5} />
              <Icon kind="magnify" x={cx + 50} y={540} s={0.7} />
            </Appear>
          ))}
          <path d="M1690 640 Q1410 800 1130 640" fill="none" stroke={C.emerald} strokeWidth={12} strokeLinecap="round" strokeDasharray="20 14" />
          <path d="M1160 650 l-34 -34 M1160 650 l-44 10" stroke={C.emerald} strokeWidth={12} strokeLinecap="round" />
        </Appear>

        {/* Non-tradable */}
        <Appear at={R10[2] + 0.5} out={R10[3] - 2} from="fade">
          <Icon kind="building" x={1270} y={520} s={2.4} />
          <Appear at={R10[2] + 1.8}>
            <Icon kind="bulb" x={1270} y={540} s={1.3} />
          </Appear>
          <Icon kind="lock" x={1470} y={640} s={1.4} />
          <Person x={1700} y={840} s={0.6} {...CROWD[6]} arms="point" flip />
          <Appear at={R10[2] + 4}>
            <Icon kind="cross" x={1620} y={590} s={1.1} />
          </Appear>
        </Appear>

        {/* Hypothesis Validator */}
        <Appear at={R10[3] + 0.3} out={R10[4]} from="fade">
          <Icon kind="bulb" x={1080} y={500} s={1.5} />
          <Icon kind="magnify" x={1410} y={500} s={1.7} />
          <Appear at={R10[3] + 2}><Icon kind="check" x={1640} y={440} s={1.2} /></Appear>
          <Appear at={R10[3] + 3}><Icon kind="box" x={1740} y={560} s={1.4} /></Appear>
        </Appear>

        {/* Hypothesis Generator */}
        <Appear at={R10[4] + 0.3} from="fade">
          <Icon kind="flask" x={1200} y={560} s={2.2} />
          {[
            [1450, 400],
            [1620, 520],
            [1500, 660],
          ].map(([x, y], i) => (
            <Appear key={i} at={R10[4] + 1.2 + i * 0.7}>
              <Icon kind="bulb" x={x} y={y} s={1.3} />
            </Appear>
          ))}
        </Appear>
      </Rough>

      <Label at={0.8} x={960} y={70} lines={['RISET PASAR YANG EFEKTIF']} size={44} bg={C.emerald} fg="#fff" />
      {PILLS.map((p, i) => {
        const on = between(t, PILL_RANGE[i][0], PILL_RANGE[i][1]);
        return (
          <Appear key={p} at={6 + i * 0.2} from="down">
            <rect x={76 + i * 354} y={125} width={340} height={52} rx={26} fill={on ? PILL_COL[i] : '#ffffffbb'} {...ST} strokeWidth={4} />
            <Txt x={246 + i * 354} y={152} size={25}>{p}</Txt>
          </Appear>
        );
      })}
      <Label at={25.6} out={27.6} x={1410} y={540} lines={['2 FUNGSI RISET']} size={70} bg={C.yellow} />
      <Label at={R10[2] + 5.5} out={25.4} x={1410} y={820} lines={['ASET INTI PERUSAHAAN']} size={36} bg={C.yellow} />
      <Label at={R10[3] + 0.6} out={R10[4]} x={1410} y={800} lines={['HYPOTHESIS VALIDATOR']} sub={['Menguji ide sebelum produk dibuat']} size={38} bg={C.emerald} fg="#fff" subFg="#fff" />
      <Label at={R10[4] + 0.6} x={1410} y={800} lines={['HYPOTHESIS GENERATOR']} sub={['Eksperimen menghasilkan ide baru']} size={38} bg={C.yellow} />
      <Label at={R10[1] + 3} out={R10[2]} x={1410} y={800} lines={['RISET BERULANG, BUKAN SEKALI']} size={34} bg={C.blue} fg="#fff" />
    </>
  );
};

/* ================================================================== */
/* SCENE 11 — Rekap tiga fondasi menyatu jadi bangunan startup          */
/* ================================================================== */
export const sfx11: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 8.8, name: 'pop'},
  {at: 11, name: 'ding'},
  {at: 13.3, name: 'pop'},
  {at: 15.5, name: 'ding'},
  {at: 17.5, name: 'pop'},
  {at: 20, name: 'ding'},
  {at: 23, name: 'whoosh', vol: 0.45},
  {at: 24.5, name: 'ding'},
  {at: 25, name: 'sparkle'},
];

export const S11: React.FC = () => {
  const t = useT();
  const done = t > 24;
  return (
    <>
      <Rough>
        <Sky />
        <Ground />
        {/* fasad bangunan */}
        <Appear at={23} from="up" dist={120}>
          <rect x={210} y={380} width={1500} height={420} fill="#fff8e7" {...ST} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={330 + i * 200} y={440} width={90} height={110} rx={10} fill={t > 26 + i * 0.1 ? C.yellow : '#bfe9ff'} {...ST} />
          ))}
        </Appear>

        <Pillar cx={360} w={300} top={380} color={C.emerald} p={prog(t, 8.8, 10.8)} />
        <Pillar cx={960} w={300} top={380} color={C.blue} p={prog(t, 13.3, 15.3)} />
        <Pillar cx={1560} w={300} top={380} color={C.orange} p={prog(t, 17.5, 19.5)} />
        <Roof x1={210} x2={1710} y={360} h={130} at={24} label="STARTUP" />

        {/* Passion: tetap semangat walau hujan */}
        <Appear at={11} out={22.5}>
          <Cloud x={360} y={290} dark s={1.3} />
        </Appear>
        <Appear at={11}>
          <Person x={360} y={900} s={0.95} {...CAST.raka} arms={between(t, 11, 20) ? 'cheer' : 'wave'} mood="happy" />
        </Appear>
        {/* Team: Hacker, Hustler, Hipster */}
        <Appear at={15.5}>
          <Person x={830} y={900} s={0.8} {...CAST.dimas} arms="type" />
          <Person x={960} y={900} s={0.8} {...CAST.lia} arms="point" talk />
          <Person x={1090} y={900} s={0.8} {...CAST.nadia} arms="hold" flip />
          <Icon kind="mega" x={960} y={560} s={0.9} />
        </Appear>
        {/* Market segmentation: pelanggan terbagi, satu segmen dipilih */}
        <Appear at={20}>
          {[1430, 1560, 1690].map((px, i) => (
            <g key={px}>
              <ellipse cx={px} cy={880} rx={62} ry={90} fill={[C.pink, C.blue, C.yellow][i]} opacity={0.35} />
              <Person x={px} y={915} s={0.5} {...CROWD[i + 2]} shirt={[C.pink, C.blue, C.yellow][i]} arms={i === 1 ? 'wave' : 'down'} />
            </g>
          ))}
          <ellipse cx={1560} cy={880} rx={74} ry={102} fill="none" stroke={C.emerald} strokeWidth={8} strokeDasharray="16 10" />
          <Icon kind="star" x={1560} y={700} s={1.1} />
        </Appear>
        {done && (
          <>
            <Sparkle x={300} y={300} s={1.4} />
            <Sparkle x={1620} y={300} s={1.2} phase={2} color={C.pink} />
          </>
        )}
      </Rough>

      <Label at={1} x={960} y={90} lines={['3 FONDASI UTAMA']} size={50} bg={C.emerald} fg="#fff" />
      <Label at={10.8} x={360} y={290} lines={['PASSION']} size={42} bg="#fff" />
      <Label at={15.3} x={960} y={290} lines={['TEAM']} size={42} bg="#fff" />
      <Label at={19.5} x={1560} y={300} lines={['MARKET', 'SEGMENTATION']} size={34} bg="#fff" />
      <Label at={16} x={830} y={560} lines={['Hacker']} size={26} bg={C.blue} fg="#fff" />
      <Label at={16.3} x={1090} y={560} lines={['Hipster']} size={26} bg={C.orange} />
      <Label at={16.6} x={960} y={500} lines={['Hustler']} size={26} bg={C.pink} />
      <Label at={23} x={960} y={130} lines={['TIGA FONDASI YANG', 'MENENTUKAN NASIB STARTUP']} size={54} bg={C.yellow} />
    </>
  );
};

/* ================================================================== */
/* SCENE 12 — Penutup: lambaian, Thank You, kredit, fade out            */
/* ================================================================== */
export const sfx12: Sfx[] = [
  {at: 1, name: 'pop'},
  {at: 12, name: 'ding'},
  {at: 12.2, name: 'sparkle'},
  {at: 18, name: 'whoosh', vol: 0.45},
  {at: 19, name: 'pop'},
  {at: 20.2, name: 'pop'},
  {at: 21.4, name: 'pop'},
  {at: 22.6, name: 'ding'},
];

const FINAL = [CAST.raka, CAST.dimas, CAST.lia, CAST.nadia, CAST.pedagang, CAST.researcher, CAST.tourist, CROWD[0], CROWD[2], CROWD[4]];
const NAMES = [
  {n: 'Syifa Amalia Hariyanti', c: C.pink},
  {n: 'Daffa Ramadhan Jauhari', c: C.blue},
  {n: 'Abyan Ezra Yudhistira', c: C.orange},
];

export const S12: React.FC = () => {
  const t = useT();
  const zoom = prog(t, 11, 17);
  const z = lerp(1.35, 1, zoom);
  const arrive = prog(t, 0.4, 3.6);
  return (
    <>
      <Rough>
        <g transform={`translate(960 540) scale(${z}) translate(-960 ${-lerp(600, 540, zoom)})`}>
          <Sky />
          <Bunting x1={0} x2={960} y={140} />
          <Bunting x1={960} x2={1920} y={140} />
          <Ground />
          <Stall x={250} y={830} w={380} sign="SAYUR SEGAR" goods="veg" />
          <Stall x={1670} y={830} w={380} sign="BUAH MANIS" a={C.orange} goods="fruit" />
          <Stall x={960} y={830} w={520} sign="TOKO STARTUP" a={C.emerald} goods="snack">
            <Person x={960} y={830} {...CAST.raka} arms="wave" />
          </Stall>
          {FINAL.map((look, i) => {
            const fx = 380 + i * 128;
            const sx = i % 2 ? 2100 : -180;
            const x = lerp(sx, fx, arrive);
            return (
              <Person
                key={i}
                x={x}
                y={905 + (i % 3) * 10}
                s={0.85}
                {...look}
                walk={arrive < 1}
                flip={arrive < 1 ? sx > fx : fx > 960}
                arms={arrive < 1 ? 'down' : i % 2 ? 'cheer' : 'wave'}
                phase={i * 7}
              />
            );
          })}
        </g>
      </Rough>

      <Label at={12} out={18} x={960} y={190} lines={['THANK YOU FOR WATCHING!']} size={104} bg={C.yellow} />

      {/* kredit */}
      <Appear at={18} from="up" dist={1100}>
        <rect x={0} y={0} width={1920} height={1080} fill={C.deep} />
        <circle cx={140} cy={140} r={90} fill={C.emerald} opacity={0.5} />
        <circle cx={1800} cy={960} r={130} fill={C.yellow} opacity={0.35} />
        <circle cx={1760} cy={170} r={60} fill={C.pink} opacity={0.5} />
        <circle cx={220} cy={900} r={70} fill={C.blue} opacity={0.5} />
      </Appear>
      <Label at={19} x={960} y={260} lines={['KELOMPOK 2 – MARKET SEGMENTATION']} size={62} bg={C.yellow} />
      {NAMES.map((m, i) => (
        <Appear key={m.n} at={20.2 + i * 1.2} from="left" dist={300}>
          <circle cx={520} cy={470 + i * 110} r={28} fill={m.c} {...ST} />
          <Txt x={580} y={472 + i * 110} size={64} color="#fff" anchor="start">{m.n}</Txt>
        </Appear>
      ))}
    </>
  );
};
