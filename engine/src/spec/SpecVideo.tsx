import React from 'react';
import {AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, staticFile, useVideoConfig} from 'remotion';
import {TransitionSeries} from '@remotion/transitions';
import {CameraLayer, useCamera} from '../camera/Camera';
import {DialogueScene, DialogueTexts} from '../dialogue/DialogueScene';
import {SetBehind, SetFront} from '../sets/SetView';
import {AnimatedHost} from '../character/AnimatedHost';
import {HOST_VIEWBOX, HostLook} from '../character/Host';
import {Checklist} from '../templates/Checklist';
import {Backdrop} from '../templates/Backdrop';
import {MOODS} from '../sets/tropics';
import {Grade} from '../templates/Grade';
import {Captions} from '../templates/Captions';
import {BG, Bg, Layout, useLayout} from '../templates/common';
import {FactCard} from '../templates/FactCard';
import {PropHero} from '../templates/PropHero';
import {SafeZoneGuide} from '../templates/SafeZoneGuide';
import {Stage} from '../templates/Stage';
import {TitleCard} from '../templates/TitleCard';
import {buildTransition} from '../transitions';
import {Scene, VideoSpec, VideoSpecSchema} from './schema';

const FPS = 30;
const sceneFrames = (s: Scene, fps: number) => Math.max(1, Math.round(s.duration * fps));

const SceneHostLayer: React.FC<{scene: Scene; cast: VideoSpec['cast']; layout: Layout}> = ({scene, cast, layout}) => {
  const {fps} = useVideoConfig();
  const h = scene.host;
  if (!h || !layout.host) return null;
  const base = cast[h.who];
  if (!base) throw new Error(`Scene "${scene.id}": host "${h.who}" is not in spec.cast`);
  const look: HostLook = {...base, ...h.look};
  const height = layout.host.height;
  const width = (height * HOST_VIEWBOX.w) / HOST_VIEWBOX.h;
  // A host on the right is mirrored so they face (and point at) the content.
  const mirror = h.position === 'right' && !layout.vertical;
  return (
    <div style={{position: 'absolute', left: layout.host.cx - width / 2, top: layout.host.bottom - height, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <AnimatedHost look={look} height={height} seed={4} cues={h.cues.map((c) => ({...c, at: Math.round(c.at * fps)}))} />
    </div>
  );
};

const SceneView: React.FC<{scene: Scene; cast: VideoSpec['cast']; captions: boolean}> = ({scene, cast, captions}) => {
  const {fps} = useVideoConfig();
  const layout = useLayout(scene.host);
  const cam = useCamera(scene, layout);
  const bg = scene.background as Bg;
  const box = layout.content;
  const onSet = Boolean(scene.set);

  let content: React.ReactNode;
  switch (scene.template) {
    case 'titleCard':
      content = <TitleCard box={box} bg={bg} kicker={scene.kicker} title={scene.title} subtitle={scene.subtitle} onSet={onSet} />;
      break;
    case 'propHero':
      content = <PropHero box={box} bg={bg} prop={scene.prop} caption={scene.caption} label={scene.label} vertical={layout.vertical} onSet={onSet} />;
      break;
    case 'checklist':
      content = <Checklist box={box} bg={bg} title={scene.title} items={scene.items} revealAt={scene.revealAt} duration={scene.duration} onSet={onSet} />;
      break;
    case 'factCard':
      content = <FactCard box={box} bg={bg} text={scene.text} highlight={scene.highlight} source={scene.source} />;
      break;
    case 'stage':
      content = <Stage box={box} bg={bg} props={scene.props} caption={scene.caption} captionAt={scene.captionAt} vertical={layout.vertical} onSet={onSet} />;
      break;
    case 'dialogue':
      content = <DialogueScene scene={scene} />;
      break;
  }

  return (
    <AbsoluteFill style={{background: BG[bg], overflow: 'hidden'}}>
      {scene.set && <SetBehind name={scene.set.name} cam={cam} dim={scene.set.dim} bg={bg} mood={scene.set.mood} ox={scene.set.offsetX} oy={scene.set.offsetY} />}
      {!scene.set && scene.backdrop !== 'none' && <Backdrop kind={scene.backdrop} bg={bg} />}
      <CameraLayer cam={cam}>
        {content}
        <SceneHostLayer scene={scene} cast={cast} layout={layout} />
      </CameraLayer>
      {scene.set && <SetFront name={scene.set.name} cam={cam} mood={scene.set.mood} ox={scene.set.offsetX} oy={scene.set.offsetY} />}
      {scene.set?.name === 'tropics' && <Grade vignette={0.42} warm={MOODS[scene.set.mood].wash} warmOpacity={MOODS[scene.set.mood].washOpacity} />}
      {scene.template === 'dialogue' && <DialogueTexts scene={scene} />}
      {captions && scene.voice?.words && <Captions words={scene.voice.words} delay={scene.voice.delay} />}
      {scene.voice && (
        <Sequence from={Math.round(scene.voice.delay * fps)} layout="none">
          <Audio src={staticFile(scene.voice.src)} />
        </Sequence>
      )}
      {/* a dialogue beat: several lines, each with its own audio and (speaker-tagged) captions */}
      {scene.voices?.map((v) => (
        <React.Fragment key={v.src}>
          {captions && v.words && <Captions words={v.words} delay={v.delay} speaker={v.name} accent={v.accent} top={scene.template === 'dialogue'} />}
          <Sequence from={Math.round(v.delay * fps)} layout="none">
            <Audio src={staticFile(v.src)} />
          </Sequence>
        </React.Fragment>
      ))}
      <SafeZoneGuide />
    </AbsoluteFill>
  );
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Music + effects for the whole video. Music ducks under the voice and fades in/out. */
const AudioLayer: React.FC<{plan: NonNullable<VideoSpec['audio']>}> = ({plan}) => {
  const {fps} = useVideoConfig();
  const total = Math.round(plan.total * fps);
  const m = plan.music;
  const musicVolume = (f: number) => {
    if (!m) return 0;
    const t = f / fps;
    let w = 0; // 0 = voice silent, 1 = voice speaking
    for (const d of plan.duck) w = Math.max(w, clamp01((t - (d.from - 0.3)) / 0.3) * clamp01((d.to + 0.5 - t) / 0.5));
    const base = m.volume - (m.volume - m.duckTo) * w;
    const fadeIn = m.fadeIn > 0 ? clamp01(t / m.fadeIn) : 1;
    const fadeOut = m.fadeOut > 0 ? clamp01((plan.total - t) / m.fadeOut) : 1;
    return base * fadeIn * fadeOut;
  };
  return (
    <>
      {m && (
        <Sequence from={0} durationInFrames={total} layout="none">
          <Audio src={staticFile(m.src)} volume={musicVolume} loop />
        </Sequence>
      )}
      {plan.sfx.map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * fps)} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </>
  );
};

/** Renders any valid spec: scenes joined by the transitions the spec asks for. */
export const SpecVideo: React.FC<VideoSpec> = (spec) => {
  const {fps, width, height} = useVideoConfig();
  return (
    <>
    <TransitionSeries>
      {spec.scenes.flatMap((scene, i) => {
        const t = i > 0 ? buildTransition(scene.transition, fps, width, height) : null;
        return [
          t ? <TransitionSeries.Transition key={`${scene.id}-in`} presentation={t.presentation} timing={t.timing} /> : null,
          <TransitionSeries.Sequence key={scene.id} durationInFrames={sceneFrames(scene, fps)} name={scene.id}>
            <SceneView scene={scene} cast={spec.cast} captions={spec.captions} />
          </TransitionSeries.Sequence>,
        ].filter(Boolean);
      })}
    </TransitionSeries>
    {spec.audio && <AudioLayer plan={spec.audio} />}
    </>
  );
};

/** Validates the spec (readable errors) and sizes the video: scenes minus transition overlaps. */
export const calculateSpecMetadata: CalculateMetadataFunction<VideoSpec> = ({props}) => {
  const result = VideoSpecSchema.safeParse(props);
  if (!result.success) {
    const lines = result.error.issues.map((i) => `  • ${i.path.join('.') || '(root)'}: ${i.message}`);
    throw new Error(`Invalid scene spec:\n${lines.join('\n')}`);
  }
  const spec = result.data;
  let frames = 0;
  spec.scenes.forEach((s, i) => {
    frames += sceneFrames(s, FPS);
    if (i > 0 && s.transition && s.transition.type !== 'cut') {
      const tf = Math.max(2, Math.round(s.transition.duration * FPS));
      if (tf >= sceneFrames(s, FPS) || tf >= sceneFrames(spec.scenes[i - 1], FPS)) {
        throw new Error(`Scene "${s.id}": transition (${s.transition.duration}s) must be shorter than both neighbouring scenes`);
      }
      frames -= tf;
    }
  });
  return {durationInFrames: frames, fps: FPS, props: spec};
};
