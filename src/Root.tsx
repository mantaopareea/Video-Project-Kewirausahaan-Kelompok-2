import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile} from 'remotion';
import {C, FONT, MUSIC_VOLUME} from './theme';
import {FPS, HEIGHT, SCENES, TOTAL_FRAMES, WIDTH} from './timeline';
import {Shell} from './kit';
import {SCENE_MAP} from './scenes';

const Video: React.FC = () => (
  <AbsoluteFill style={{background: C.cream, fontFamily: FONT}}>
    <Audio src={staticFile('audio/music.wav')} volume={MUSIC_VOLUME} />
    {SCENES.map((sc) => {
      const S = SCENE_MAP[sc.id];
      return (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.frames}>
          <Shell sc={sc} sfx={S.sfx}>
            <S.Component />
          </Shell>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <Composition
    id="MarketSegmentation"
    component={Video}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
