// Asset registry, generated from assets-src/manifest.json (the single source of
// truth: id -> original file, source, licence). `npm run assets` writes the
// palette-locked copies to public/props/<id>.svg. The spec only uses ids.
import manifest from '../../assets-src/manifest.json';

export type PropAsset = {file: string; source: string; license: string};

const entries = manifest.props as Record<string, {src: string; source: string; license: string}>;

export const PROPS: Record<string, PropAsset> = Object.fromEntries(
  Object.entries(entries).map(([id, a]) => [id, {file: `props/${id}.svg`, source: a.source, license: a.license}]),
);

export const getProp = (id: string): PropAsset => {
  const p = PROPS[id];
  if (!p) throw new Error(`Unknown prop "${id}". Known props: ${Object.keys(PROPS).join(', ')}`);
  return p;
};
