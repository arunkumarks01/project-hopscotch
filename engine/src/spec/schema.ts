// The scene spec: the contract between the assistant (writes it) and the
// renderer (draws it). It is plain JSON and deliberately engine-agnostic:
// times are in seconds, colours are palette names, assets are ids. Nothing
// here knows about React or Remotion, so the renderer can be swapped later.
import {z} from 'zod';

export const Seconds = z.number().min(0);

export const PaletteBg = z.enum(['cream', 'navy', 'amber', 'teal', 'coral']);

export const HostLookSchema = z.object({
  body: z.enum(['slim', 'regular', 'broad']),
  head: z.enum(['round', 'oval', 'square']),
  skin: z.enum(['porcelain', 'light', 'tan', 'brown', 'deep']),
  hair: z.enum(['bald', 'short', 'sidePart', 'curly', 'long', 'bun', 'spiky']),
  hairColor: z.enum(['black', 'brown', 'blonde', 'auburn', 'gray']),
  facialHair: z.enum(['none', 'stubble', 'mustache', 'beard']),
  glasses: z.enum(['none', 'round', 'square']),
  outfit: z.enum(['suit', 'hoodie', 'tshirt', 'labcoat', 'sweater']),
});

export const HostCueSchema = z.object({
  at: Seconds,
  pose: z.enum(['idle', 'wave', 'explain', 'point', 'think', 'shrug', 'present']),
  expression: z.enum(['neutral', 'happy', 'curious', 'surprised', 'concerned']).optional(),
  talk: z.boolean().optional(),
});

/** A character appearing in a scene. */
export const SceneHostSchema = z.object({
  who: z.string(), // key into spec.cast
  position: z.enum(['left', 'right', 'center']).default('left'),
  look: HostLookSchema.partial().optional(), // per-scene override, e.g. a different outfit
  cues: z.array(HostCueSchema).min(1),
});

// ---- Templates: each has its own content shape ----------------------------

const TitleCard = z.object({
  template: z.literal('titleCard'),
  kicker: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
});

const PropHero = z.object({
  template: z.literal('propHero'),
  prop: z.string(), // asset id
  caption: z.string().optional(),
  label: z.string().optional(), // small tag on the prop, e.g. "MILK"
});

const Checklist = z.object({
  template: z.literal('checklist'),
  title: z.string(),
  items: z.array(z.string()).min(1).max(6),
  revealAt: z.array(Seconds).optional(), // per item; evenly spread if omitted
});

const FactCard = z.object({
  template: z.literal('factCard'),
  text: z.string(),
  highlight: z.string().optional(), // word/phrase inside text to colour
  source: z.string().optional(), // shown small under the card, e.g. "Journal of Marketing, 2009"
});

/** A prop placed on stage. x/y are fractions of the content area (y = where the prop's base sits). */
export const StagePropSchema = z.object({
  id: z.string().optional(), // camera target name is "prop:<id>" (defaults to the prop id)
  prop: z.string(),
  x: z.number().min(-0.2).max(1.2),
  y: z.number().min(0).max(1.2),
  size: z.number().min(0.03).max(1).default(0.25), // fraction of the content area's shorter side
  at: Seconds.default(0),
  enter: z.enum(['pop', 'drop', 'slideLeft', 'slideRight', 'rise', 'none']).default('pop'),
  idle: z.enum(['float', 'wobble', 'bounce', 'none']).default('float'),
  label: z.string().optional(),
  focus: z.boolean().default(false), // auto-camera visits this prop when it enters
  moveTo: z.object({at: Seconds, x: z.number(), y: z.number(), duration: Seconds.default(1)}).optional(),
  exitAt: Seconds.optional(),
  flip: z.boolean().default(false),
  // Placement used instead of x/y/size/moveTo in 9:16, where the set is scaled differently.
  v: z
    .object({
      x: z.number().min(-0.2).max(1.2),
      y: z.number().min(0).max(2.5), // may exceed 1 to sit on a set's ground, below the stage area
      size: z.number().min(0.03).max(1),
      moveTo: z.object({at: Seconds, x: z.number(), y: z.number(), duration: Seconds.default(1)}),
    })
    .partial()
    .optional(),
});

const Stage = z.object({
  template: z.literal('stage'),
  props: z.array(StagePropSchema).min(1).max(12),
  caption: z.string().optional(),
  captionAt: z.enum(['bottom', 'top']).default('bottom'), // move the caption out of the action's way
});

// ---- Dialogue (country-ball comedy): actors, staged objects, on-screen texts ----------------

/** Acting cue for a ball. Times in seconds (anchors like "@word" are resolved by build-spec). */
export const BallCueSchema = z.discriminatedUnion('do', [
  z.object({at: Seconds, do: z.literal('expression'), id: z.string()}),
  z.object({at: Seconds, do: z.literal('hop'), height: z.number().optional(), dur: Seconds.optional(), count: z.number().optional()}),
  z.object({at: Seconds, do: z.literal('drop'), from: z.number().optional(), dur: Seconds.optional()}),
  z.object({at: Seconds, do: z.literal('move'), dx: z.number(), dur: Seconds, style: z.enum(['slide', 'hop', 'lunge']).optional(), hops: z.number().optional()}),
  z.object({at: Seconds, do: z.literal('look'), x: z.number(), y: z.number()}),
  z.object({at: Seconds, do: z.literal('turn'), to: z.number()}),
  z.object({at: Seconds, do: z.literal('say'), dur: Seconds, env: z.array(z.number()).optional()}),
  z.object({at: Seconds, do: z.literal('react'), kind: z.enum(['hit', 'shock', 'cheer']), dur: Seconds.optional(), dir: z.union([z.literal(-1), z.literal(0), z.literal(1)]).optional()}),
  z.object({at: Seconds, do: z.literal('emote'), kind: z.enum(['sweat', 'sparkle', 'anger', 'heart', 'question', 'exclaim', 'zzz', 'money']), dur: Seconds.optional()}),
  z.object({at: Seconds, do: z.literal('wear'), wearable: z.enum(['none', 'topHat', 'helmet', 'wizardHat', 'crown'])}),
  z.object({at: Seconds, do: z.literal('hold'), item: z.enum(['none', 'sword', 'trophy', 'baguette', 'flag', 'stamp', 'checkbook', 'binoculars', 'suitcase', 'rocket', 'chip', 'panda', 'bubbleTea', 'moneyBag', 'bear']), side: z.enum(['left', 'right']).optional()}),
  z.object({at: Seconds, do: z.literal('scale'), to: z.number(), dur: Seconds.optional()}),
]);

const PortraitOverride = z.object({x: z.number(), y: z.number(), size: z.number()}).partial();

export const ActorSchema = z.object({
  id: z.string(),
  flag: z.string(), // file name in public/flags, e.g. "it", "gb-eng", "bougainville"
  x: z.number(), // ground point, fraction of the frame width
  y: z.number().default(0.74), // ground point, fraction of the frame height
  size: z.number().default(0.22), // ball diameter, fraction of the frame's shorter side
  appearAt: Seconds.default(0), // invisible before this time
  disappearAt: Seconds.optional(),
  wearable: z.enum(['none', 'topHat', 'helmet', 'wizardHat', 'crown']).default('none'),
  held: z.object({item: z.enum(['none', 'sword', 'trophy', 'baguette', 'flag', 'stamp', 'checkbook', 'binoculars', 'suitcase', 'rocket', 'chip', 'panda', 'bubbleTea', 'moneyBag', 'bear']), side: z.enum(['left', 'right']).default('right')}).optional(),
  faceItem: z.enum(['none', 'mustache']).default('none'),
  mouthless: z.boolean().default(false),
  // Walk-on: hops in from off-screen (left/right) instead of just appearing. `at` defaults to appearAt.
  enter: z.object({from: z.enum(['left', 'right']), at: Seconds.optional(), dur: Seconds.default(0.9), hops: z.number().default(3)}).optional(),
  glow: z.string().optional(),
  blur: z.number().default(0),
  jelly: z.record(z.string(), z.union([z.number(), z.boolean(), z.string()])).optional(),
  z: z.number().default(0), // draw order among actors/objects
  v: PortraitOverride.optional(), // placement used instead in 9:16
  cues: z.array(BallCueSchema).default([]),
});

/** A drawn object on the stage (ballot box, suitcase, gift pile, bush with eyes…). */
export const ObjectSchema = z.object({
  id: z.string().optional(),
  kind: z.string(), // a name from src/dialogue/objects.tsx
  x: z.number(),
  y: z.number(), // base point, fraction of the frame height
  size: z.number().default(0.2),
  at: Seconds.default(0),
  exitAt: Seconds.optional(),
  enter: z.enum(['pop', 'drop', 'rise', 'slideLeft', 'slideRight', 'none']).default('pop'),
  layer: z.enum(['behind', 'front']).default('behind'), // relative to the actors
  flip: z.boolean().default(false),
  rustle: z.boolean().default(false), // sways as if something is moving inside
  z: z.number().default(0),
  v: PortraitOverride.optional(),
  moveTo: z.object({at: Seconds, x: z.number(), y: z.number(), duration: Seconds.default(0.8)}).optional(),
});

export const TextSchema = z.object({
  text: z.string(),
  at: Seconds,
  exitAt: Seconds.optional(),
  y: z.number().default(0.14), // fraction of frame height (keep inside the platform safe area)
  style: z.enum(['punch', 'title']).default('punch'),
});

const Dialogue = z.object({
  template: z.literal('dialogue'),
  actors: z.array(ActorSchema).min(1).max(8),
  objects: z.array(ObjectSchema).default([]),
  texts: z.array(TextSchema).default([]),
});

/** A situational background with parallax layers. */
export const SetSchema = z.object({
  name: z.enum(['supermarket', 'street', 'kitchen', 'office', 'duskHills', 'tropics']),
  mood: z.enum(['dawn', 'day', 'golden', 'dusk']).default('day'), // time of day / lighting (tropics)
  // Move the world behind the actors, as fractions of the frame: x > 0 shows what is to the right (a different spot on the same island).
  offsetX: z.number().min(-1.2).max(1.2).default(0),
  offsetY: z.number().min(-0.4).max(0.4).default(0),
  dim: z.number().min(0).max(0.9).default(0), // wash of the scene background colour over the set
});

// ---- Camera & transitions -------------------------------------------------

/**
 * A camera move. `target` names something in the scene:
 *   center | content | host | hostFace | prop | caption | title | card | item:N | prop:<id>
 * cut = instant, slow = 1.2s ease, fast = 0.45s ease-out, snap = punchy spring.
 */
export const CameraMoveSchema = z.object({
  at: Seconds,
  target: z.string(),
  zoom: z.number().min(0.45).max(3).default(1.25), // < 1 pulls back (dialogue scenes only)
  roll: z.number().min(-12).max(12).optional(), // camera tilt in degrees (dutch angle)
  shake: z.number().min(0).max(2).optional(), // impact shake, decays in ~0.6s
  speed: z.enum(['cut', 'slow', 'fast', 'snap', 'drift', 'glide']).default('slow'), // drift 2s / glide 3.4s = long cinematic moves
});

export const TransitionSchema = z.object({
  type: z.enum(['cut', 'fade', 'slide', 'wipe', 'iris', 'wave', 'drop', 'swoosh', 'blob']),
  duration: Seconds.default(0.6),
  color: PaletteBg.optional(), // accent colour for wave / drop / swoosh / blob
});

export const SceneContent = z.discriminatedUnion('template', [TitleCard, PropHero, Checklist, FactCard, Stage, Dialogue]);

export const SceneSchema = z.intersection(
  z.object({
    id: z.string(),
    duration: Seconds,
    background: PaletteBg.default('cream'),
    set: SetSchema.optional(), // situational background; text then sits on a plate in `background` colour
    host: SceneHostSchema.optional(),
    narration: z.string().optional(),
    // Filled in by scripts/build-spec.mjs from the voiceover; `delay` = seconds into the scene when it starts.
    voice: z.object({src: z.string(), delay: Seconds.default(0.3), words: z.array(z.object({w: z.string(), start: Seconds, end: Seconds})).optional()}).optional(),
    // A scene with several spoken lines (a dialogue beat): one entry per line, played in order.
    voices: z
      .array(z.object({src: z.string(), delay: Seconds, speaker: z.string().optional(), name: z.string().optional(), accent: z.string().optional(), line: z.string().optional(), words: z.array(z.object({w: z.string(), start: Seconds, end: Seconds})).optional()}))
      .optional(),
    backdrop: z.enum(['none', 'shapes', 'stripes', 'bubbles', 'grid']).default('none'), // animated background when there is no set
    // Manual sound effects on top of the automatic ones. name = a key in public/audio-lib/library.json.
    sfx: z.array(z.object({at: Seconds, name: z.string(), volume: z.number().min(0).max(1).optional()})).optional(),
    minDuration: Seconds.optional(), // authoring hint: never shorter than this (applied by build-spec)
    // 'auto' = the template's built-in camera; 'static' = drift only; or explicit moves.
    camera: z.union([z.literal('auto'), z.literal('static'), z.array(CameraMoveSchema)]).default('auto'),
    transition: TransitionSchema.optional(), // how this scene comes IN (ignored on the first scene)
  }),
  SceneContent,
);

/** Resolved audio plan (written by scripts/build-spec.mjs; seconds are global video time). */
export const AudioPlanSchema = z.object({
  total: Seconds,
  music: z.object({src: z.string(), volume: z.number(), duckTo: z.number(), fadeIn: Seconds, fadeOut: Seconds}).optional(),
  duck: z.array(z.object({from: Seconds, to: Seconds})).default([]), // where the voice is speaking
  sfx: z.array(z.object({src: z.string(), at: Seconds, volume: z.number()})).default([]),
});

export const VideoSpecSchema = z.object({
  version: z.literal(1),
  title: z.string(),
  script: z.string().optional(), // path to the fact-checked script (content/<name>/script.json)
  // Authoring: pick a music track by library name; sound effects are placed automatically unless sfx: false.
  music: z.object({track: z.string(), volume: z.number().min(0).max(1).default(0.18), duckTo: z.number().min(0).max(1).default(0.07)}).optional(),
  sfx: z.boolean().default(true),
  captions: z.boolean().default(true), // burned-in word-by-word captions from the voiceover timings
  audio: AudioPlanSchema.optional(), // resolved plan; do not write by hand
  cast: z.record(z.string(), HostLookSchema),
  scenes: z.array(SceneSchema).min(1),
});

export type VideoSpec = z.infer<typeof VideoSpecSchema>;
export type Scene = z.infer<typeof SceneSchema>;
export type SceneHost = z.infer<typeof SceneHostSchema>;
export type CameraMove = z.infer<typeof CameraMoveSchema>;
export type Transition = z.infer<typeof TransitionSchema>;
export type StageProp = z.infer<typeof StagePropSchema>;
export type TemplateName = z.infer<typeof SceneContent>['template'];
