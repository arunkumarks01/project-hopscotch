import {CB_EXPRESSION_IDS, CountryballExpressionId} from './expressions';

/** Plain-English names accepted anywhere an expression id is (ported from vidforge). */
export const EXPRESSION_ALIASES: Record<string, CountryballExpressionId> = {
  smile: 'happy', glad: 'happy', cry: 'teardrop-sob', crying: 'teardrop-sob', sob: 'teardrop-sob',
  angry: 'angry-slant', mad: 'angry-slant', furious: 'grinding-rage', rage: 'grinding-rage',
  shocked: 'wide-shock', surprised: 'wide-shock', startled: 'wide-shock', afraid: 'scared', panic: 'scared', frightened: 'scared',
  smug: 'crescent-smug', smirk: 'squint-smirk', cool: 'sunglasses-cool', dizzy: 'spiral-dizzy', dazed: 'spiral-dizzy', dead: 'x-eyes-dead',
  sleepy: 'sleepy-half-mast', tired: 'sleepy-half-mast', greed: 'dollar-sign-greed', greedy: 'dollar-sign-greed',
  love: 'heart-smitten', hype: 'star-eyes-hype', excited: 'star-eyes-hype', skeptical: 'eyebrow-raise',
  suspicious: 'shifty-glance', nervous: 'shifty-glance', unamused: 'unamused-flat', bored: 'unamused-flat', deadpan: 'unamused-flat',
  thinking: 'monocle-intellect', smart: 'nerd-squint', nerd: 'nerd-squint', concerned: 'sad', puppy: 'pleading-puppy', begging: 'pleading-puppy',
  melt: 'puddle-meltdown', confused: 'derp-wall-eye', derp: 'derp-wall-eye', flex: 'geometric-flex', proud: 'geometric-flex',
};

const ids = new Set<string>(CB_EXPRESSION_IDS);

/** Resolve an id or alias to a real expression id. Unknown names throw, so a typo in a spec is caught at render time. */
export function resolveExpression(name: string): CountryballExpressionId {
  if (ids.has(name)) return name as CountryballExpressionId;
  const alias = EXPRESSION_ALIASES[name.toLowerCase()];
  if (alias) return alias;
  throw new Error(`Unknown ball expression "${name}". Use one of: ${[...ids].join(', ')} — or an alias: ${Object.keys(EXPRESSION_ALIASES).join(', ')}`);
}
