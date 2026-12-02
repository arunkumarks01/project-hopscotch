import {linearTiming, TransitionPresentation, TransitionTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {iris} from '@remotion/transitions/iris';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {palette} from '../brand/palette';
import {Transition} from '../spec/schema';
import {BG, Bg} from '../templates/common';
import {blob, drop, swoosh, wave} from './organic';

export type BuiltTransition = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  presentation: TransitionPresentation<any>;
  timing: TransitionTiming;
  frames: number;
};

/**
 * Spec transition -> Remotion presentation. `cut` returns null (no overlap).
 * Note: Remotion's shader transitions (ripple, crosswarp...) need the experimental
 * HTML-in-canvas API and fall back to a hard cut in server-side rendering, so they
 * are deliberately not offered here.
 */
export const buildTransition = (t: Transition | undefined, fps: number, W: number, H: number): BuiltTransition | null => {
  if (!t || t.type === 'cut') return null;
  const frames = Math.max(2, Math.round(t.duration * fps));
  const color = t.color ? BG[t.color as Bg] : palette.logicAmber;
  const timing = linearTiming({durationInFrames: frames});
  const presentation = (() => {
    switch (t.type) {
      case 'fade':
        return fade();
      case 'slide':
        return slide({direction: 'from-right'});
      case 'wipe':
        return wipe({direction: 'from-left'});
      case 'iris':
        return iris({width: W, height: H});
      case 'wave':
        return wave({color});
      case 'drop':
        return drop({color});
      case 'swoosh':
        return swoosh({color});
      case 'blob':
        return blob({color});
    }
  })();
  return {presentation, timing, frames};
};
