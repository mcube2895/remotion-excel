import React from 'react';
import {Composition, Still} from 'remotion';
import {loadFont} from '@remotion/google-fonts/PlusJakartaSans';
import {
  Video1GajiNumpangLewat,
  Video1Props,
} from './compositions/Video1GajiNumpangLewat';
import {CoverVideo1} from './compositions/CoverVideo1';
import {Video2GajiCicilan} from './compositions/Video2GajiCicilan';
import {CoverVideo2} from './compositions/CoverVideo2';
import {
  VIDEO1_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './theme';

loadFont('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const defaultVideoProps: Video1Props = {
  hasVoiceover: false,
  hasBgm: true,
  hasSfx: true,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* VIDEO 1: Gaji Numpang Lewat */}
      <Composition
        id="Video1GajiNumpangLewat"
        component={Video1GajiNumpangLewat}
        durationInFrames={VIDEO1_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultVideoProps}
        calculateMetadata={({props}) => ({
          durationInFrames: props.totalFrames ?? VIDEO1_DURATION_FRAMES,
        })}
      />
      <Still
        id="CoverVideo1"
        component={CoverVideo1}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* VIDEO 2: Simulasi Gaji + Punya Cicilan Tetap Bisa Nabung */}
      <Composition
        id="Video2GajiCicilan"
        component={Video2GajiCicilan}
        durationInFrames={1860}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultVideoProps}
        calculateMetadata={({props}) => ({
          durationInFrames: props.totalFrames ?? 1860,
        })}
      />
      <Still
        id="CoverVideo2"
        component={CoverVideo2}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
