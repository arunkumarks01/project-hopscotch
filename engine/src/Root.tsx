import React from 'react';
import {Composition, Folder} from 'remotion';
import {HostPoses} from './compositions/HostPoses';
import {HostVariants} from './compositions/HostVariants';
import {OUTFIT_SWAP_FRAMES, OutfitSwap} from './compositions/OutfitSwap';
import {BallPhysicsDemo, BallQualityTest, ExpressionSheet} from './compositions/BallShowcase';
import {PropSheet} from './compositions/PropSheet';
import {LOOKDEV} from './lookdev/registry';
import {Opening, OPENING_FRAMES} from './episodes/cryptocurrency/Opening';
import {Chapter1, CH1_FRAMES} from './episodes/cryptocurrency/Chapter1';
import {Chapter2, CH2_FRAMES} from './episodes/cryptocurrency/Chapter2';
import {Chapter3, CH3_FRAMES} from './episodes/cryptocurrency/Chapter3';
import {Thumbnail, ThumbnailProps} from './compositions/Thumbnail';
import {VideoSpec, VideoSpecSchema} from './spec/schema';
import {calculateSpecMetadata, SpecVideo} from './spec/SpecVideo';
// Written by scripts/build-spec.mjs (and committed as a starter) — what Studio opens by default.
import sampleSpec from './brand/studio-spec.json';

const HD = {fps: 30, width: 1920, height: 1080};
// JSON is validated (and defaults filled) by calculateSpecMetadata at render time.
const spec = sampleSpec as unknown as VideoSpec;

export const RemotionRoot: React.FC = () => (
  <>
    {/* Spec-driven video: same JSON, two formats. Pass a different spec with --props=specs/x.json */}
    <Composition id="Video" component={SpecVideo} schema={VideoSpecSchema} defaultProps={spec} calculateMetadata={calculateSpecMetadata} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="VideoVertical" component={SpecVideo} schema={VideoSpecSchema} defaultProps={spec} calculateMetadata={calculateSpecMetadata} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Folder name="Character">
      <Composition id="HostVariants" component={HostVariants} durationInFrames={180} {...HD} />
      <Composition id="HostPoses" component={HostPoses} durationInFrames={450} {...HD} />
      <Composition id="OutfitSwap" component={OutfitSwap} durationInFrames={OUTFIT_SWAP_FRAMES} {...HD} />
    </Folder>
    <Composition
      id="Thumbnail"
      component={Thumbnail}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={1}
      defaultProps={
        {
          headline: 'Why is milk at the back?',
          highlight: 'back',
          set: 'supermarket',
          prop: 'milk',
          look: {body: 'regular', head: 'round', skin: 'tan', hair: 'short', hairColor: 'brown', facialHair: 'none', glasses: 'round', outfit: 'sweater'},
          pose: 'point',
          expression: 'curious',
          hostSide: 'left',
        } satisfies ThumbnailProps
      }
    />
    <Folder name="TLB-Cryptocurrency">
      <Composition id="TLB-Crypto-Opening" component={Opening} durationInFrames={OPENING_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="TLB-Crypto-Ch1" component={Chapter1} durationInFrames={CH1_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="TLB-Crypto-Ch2" component={Chapter2} durationInFrames={CH2_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="TLB-Crypto-Ch3" component={Chapter3} durationInFrames={CH3_FRAMES} fps={30} width={1920} height={1080} />
    </Folder>
    <Folder name="LookDev">
      {LOOKDEV.map(({id, component, frames}) => (
        <Composition key={id} id={id} component={component} durationInFrames={frames ?? 1} {...HD} />
      ))}
    </Folder>
    <Folder name="Dev">
      <Composition id="PropSheet" component={PropSheet} durationInFrames={1} {...HD} />
      <Composition id="ExpressionSheet" component={ExpressionSheet} durationInFrames={1} {...HD} />
      <Composition id="BallQualityTest" component={BallQualityTest} durationInFrames={90} {...HD} />
      <Composition id="BallPhysicsDemo" component={BallPhysicsDemo} durationInFrames={170} {...HD} />
    </Folder>
  </>
);
