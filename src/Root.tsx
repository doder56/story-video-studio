import React from 'react';
import {Composition} from 'remotion';
import {StoryVideo} from './StoryVideo';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PullUpChallenge"
    component={StoryVideo}
    durationInFrames={3600}
    fps={30}
    width={1920}
    height={1080}
  />
);