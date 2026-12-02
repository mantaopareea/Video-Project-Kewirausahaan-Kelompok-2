import React from 'react';
import type {Sfx} from '../kit';
import {S01, S02, S03, S04, sfx01, sfx02, sfx03, sfx04} from './Syifa';
import {S05, S06, S07, S08, sfx05, sfx06, sfx07, sfx08} from './Daffa';
import {S09, S10, S11, S12, sfx09, sfx10, sfx11, sfx12} from './Abyan';

export const SCENE_MAP: Record<string, {Component: React.FC; sfx: Sfx[]}> = {
  s01_opening: {Component: S01, sfx: sfx01},
  s02_pillars: {Component: S02, sfx: sfx02},
  s03_passion: {Component: S03, sfx: sfx03},
  s04_compare: {Component: S04, sfx: sfx04},
  s05_team: {Component: S05, sfx: sfx05},
  s06_3h: {Component: S06, sfx: sfx06},
  s07_definition: {Component: S07, sfx: sfx07},
  s08_steps: {Component: S08, sfx: sfx08},
  s09_techniques: {Component: S09, sfx: sfx09},
  s10_research: {Component: S10, sfx: sfx10},
  s11_recap: {Component: S11, sfx: sfx11},
  s12_closing: {Component: S12, sfx: sfx12},
};
