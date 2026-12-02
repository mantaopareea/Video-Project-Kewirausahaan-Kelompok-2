import {loadFont} from '@remotion/google-fonts/Baloo2';

const {fontFamily} = loadFont('normal', {weights: ['600', '800'], subsets: ['latin']});

export const FONT = `${fontFamily}, 'Trebuchet MS', Arial, sans-serif`;

/** Volume musik latar (musik sudah di-mix pelan; naikkan/turunkan di sini). */
export const MUSIC_VOLUME = 0.32;

// Palet mengikuti identitas PPT: hijau tua, emerald, kuning, oranye, biru, pink, putih.
export const C = {
  ink: '#12372a',
  deep: '#0b3d2e',
  emerald: '#10b981',
  mint: '#bff3dc',
  yellow: '#fbbf24',
  orange: '#fb923c',
  blue: '#38a1f3',
  pink: '#f472b6',
  white: '#ffffff',
  cream: '#fff8e7',
  wood: '#c9924f',
  red: '#ef4444',
  ground: '#ecd9a8',
};
