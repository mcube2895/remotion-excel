import React from 'react';
import {Composition, Still} from 'remotion';
import {loadFont as loadJakarta} from '@remotion/google-fonts/PlusJakartaSans';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {EPISODES, estimateTimeline} from './data/timeline';
import {EpisodeProps, ExcelEpisode} from './compositions/ExcelEpisode';
import {CoverProps, EpisodeCover} from './compositions/EpisodeCover';
import {FPS, H, W} from './theme';

loadJakarta('normal', {weights: ['700', '800'], subsets: ['latin']});
loadMono('normal', {weights: ['700'], subsets: ['latin']});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {EPISODES.map((ep) => {
        const est = estimateTimeline(ep);
        const defaultProps: EpisodeProps = {
          episodeId: ep.id,
          hasVoiceover: false,
          hasBgm: true,
          hasSfx: true,
        };
        const coverProps: CoverProps = {episodeId: ep.id};

        return (
          <React.Fragment key={ep.id}>
            <Composition
              id={ep.id}
              component={ExcelEpisode}
              durationInFrames={est.totalFrames}
              fps={FPS}
              width={W}
              height={H}
              defaultProps={defaultProps}
              calculateMetadata={({props}) => ({
                durationInFrames: props.totalFrames ?? est.totalFrames,
              })}
            />
            <Still
              id={`cover-${ep.id}`}
              component={EpisodeCover}
              width={W}
              height={H}
              defaultProps={coverProps}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};
