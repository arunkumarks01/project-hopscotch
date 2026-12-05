// GLOBE: the channel's reusable Earth. Real coastlines (Natural Earth 50m, public domain) on an
// orthographic sphere, drawn in the TLB look: teal ocean, cream/amber land with ONE ink coastline
// (no country borders), a top-left key light, soft terminator, atmosphere glow, soft clouds.
// `past` warms it to an old-map sepia ("over a hundred years ago").
import {geoDistance, geoGraticule10, geoOrthographic, geoPath} from 'd3-geo';
import type {FeatureCollection} from 'geojson';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import world from '../../assets-src/geo/ne_50m_admin_0_countries.json';
import {C, Finish, mix, rng, TLB_FONT} from './look';

const LAND = world as unknown as FeatureCollection;
export const YAP: [number, number] = [138.13, 9.52];
export const PALAU: [number, number] = [134.58, 7.5];

const OCEAN = mix(C.insightTeal, C.inkNavy, 0.18);
const OCEAN_DEEP = mix(C.insightTeal, C.inkNavy, 0.62);
const LAND_FILL = mix(C.paperCream, C.logicAmber, 0.42);
const LAND_HI = mix(C.paperCream, C.logicAmber, 0.18);
const TROPIC = mix(LAND_FILL, '#7FB25E', 0.66); // greener near the equator
const DRY = mix(LAND_FILL, C.logicAmber, 0.3); // warmer in the desert belts
const COLD = mix(LAND_FILL, C.snow, 0.55);
/** Land colour bands by latitude (smooth, no country edges). */
const BANDS: [number, string][] = [[75, C.snow], [58, COLD], [44, LAND_FILL], [26, DRY], [12, TROPIC], [0, TROPIC]];
const LAT_STOPS: [number, string][] = [...BANDS, ...BANDS.slice(0, -1).reverse().map(([l, c]) => [-l, c] as [number, string])];
// "over a hundred years ago": an old printed map, not a sepia-filtered photo
const PAST = {sea: '#CDBB8E', seaDeep: '#9C7E4E', land: '#F6E8C4', ink: '#4A3118', cloud: '#FFF5DE'};

export type GlobeProps = {
  /** Centre of view (lon, lat). */
  lon: number;
  lat: number;
  /** Sphere radius in px, and its centre on the 1920x1080 frame. */
  R: number;
  cx?: number;
  cy?: number;
  past?: boolean;
  pin?: {at: [number, number]; drop?: number; ring?: number; label?: string; labelOpacity?: number} | null;
  /** 0..1 cloud cover drawn on the sphere. */
  clouds?: number;
  stars?: boolean;
  /** Big soft clouds sweeping past the lens (the dive). 0..1 */
  frontClouds?: number;
  /** Animation: clouds drift east by this many degrees; front clouds rush toward the lens (scale). */
  cloudDrift?: number;
  frontZoom?: number;
  /** Extra map furniture drawn on top (labels, routes): gets the projection; null = point is on the far side. */
  overlay?: (at: (p: [number, number]) => [number, number] | null) => React.ReactNode;
};

export const Globe: React.FC<GlobeProps> = ({lon, lat, R, cx = 960, cy = 540, past = false, pin = null, clouds = 0.6, stars = true, frontClouds = 0, cloudDrift = 0, frontZoom = 1, overlay}) => {
  const proj = geoOrthographic().rotate([-lon, -lat]).scale(R).translate([cx, cy]).clipAngle(90);
  const path = geoPath(proj);
  const visible = (p: [number, number]) => geoDistance(p, [lon, lat]) < Math.PI / 2 - 0.05;
  const r = rng(5);
  const starField = Array.from({length: 180}, () => ({x: r() * 1920, y: r() * 1080, s: r() * r() * 2.6 + 0.4, o: 0.25 + r() * 0.75}));
  // cloud CLUSTERS: 3-5 overlapping puffs each, so they read as weather, not puddles
  const cloudSpots = Array.from({length: 34}, (_, i) => {
    const ll: [number, number] = [-180 + r() * 360, -55 + r() * 110];
    const puffs = Array.from({length: 6 + Math.floor(r() * 5)}, (_, j) => ({dx: (j - 4) * 2.4 + (r() - 0.5) * 3, dy: (r() - 0.5) * 3.4 + Math.sin(j) * 1.2, s: 0.45 + r() * 0.8}));
    return {ll, puffs, i};
  });
  const waves = Array.from({length: 260}, () => [-180 + r() * 360, -70 + r() * 140] as [number, number]);
  const pinPt = pin && visible(pin.at) ? proj(pin.at) : null;
  // screen y of a latitude on the central meridian (for the land colour bands)
  const latY = (l: number) => cy - R * (Math.sin((l * Math.PI) / 180) * Math.cos((lat * Math.PI) / 180) - Math.cos((l * Math.PI) / 180) * Math.sin((lat * Math.PI) / 180));
  const ink = past ? PAST.ink : C.inkNavy;

  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 25%, ${mix(C.inkNavy, C.insightTeal, 0.12)} 0%, ${C.deepInk} 70%)`}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <radialGradient id="globe-ocean" cx="35%" cy="30%" r="75%">
            <stop offset="0" stopColor={past ? mix(PAST.sea, '#FFF3D6', 0.35) : mix(OCEAN, C.snow, 0.18)} />
            <stop offset="0.55" stopColor={past ? PAST.sea : OCEAN} />
            <stop offset="1" stopColor={past ? PAST.seaDeep : OCEAN_DEEP} />
          </radialGradient>
          <linearGradient id="globe-landlat" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={latY(90)} y2={latY(-90)}>
            {LAT_STOPS.map(([l, c], i) => (
              <stop key={i} offset={(latY(l) - latY(90)) / (latY(-90) - latY(90))} stopColor={c} />
            ))}
          </linearGradient>
          <radialGradient id="globe-light" cx="32%" cy="28%" r="80%">
            <stop offset="0" stopColor="#FFF6DA" stopOpacity={0.38} />
            <stop offset="0.38" stopColor="#FFF6DA" stopOpacity={0} />
            <stop offset="0.62" stopColor={C.deepInk} stopOpacity={0.16} />
            <stop offset="0.85" stopColor={C.deepInk} stopOpacity={0.5} />
            <stop offset="1" stopColor={C.deepInk} stopOpacity={0.78} />
          </radialGradient>
          <radialGradient id="globe-atmo" cx="50%" cy="50%" r="50%">
            <stop offset="0.86" stopColor="#8FE3F0" stopOpacity={0} />
            <stop offset="0.93" stopColor="#8FE3F0" stopOpacity={0.45} />
            <stop offset="1" stopColor="#8FE3F0" stopOpacity={0} />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx={cx} cy={cy} r={R} />
          </clipPath>
          <filter id="coast" x="-5%" y="-5%" width="110%" height="110%">
            <feMorphology in="SourceAlpha" operator="dilate" radius={Math.max(1.4, Math.min(4, R / 260))} result="d" />
            <feFlood floodColor={ink} />
            <feComposite in2="d" operator="in" result="o" />
            <feMerge>
              <feMergeNode in="o" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {stars && starField.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#FFF8E6" opacity={s.o} />)}

        <g>
          {/* atmosphere glow */}
          {!past && <circle cx={cx} cy={cy} r={R * 1.09} fill="url(#globe-atmo)" />}
          <circle cx={cx} cy={cy} r={R} fill="url(#globe-ocean)" />
          <g clipPath="url(#globe-clip)">
            <path d={path(geoGraticule10()) ?? ''} fill="none" stroke={past ? PAST.ink : C.snow} strokeOpacity={past ? 0.18 : 0.08} strokeWidth={1.2} />
            {/* old-map sea marks */}
            {past && (
              <g stroke={PAST.ink} strokeOpacity={0.3} strokeWidth={Math.max(1.5, R / 400)} fill="none" strokeLinecap="round">
                {waves.filter(visible).map((w, i) => {
                  const p = proj(w)!;
                  const k = Math.max(5, Math.min(26, R / 60));
                  return <path key={i} d={`M ${p[0] - k} ${p[1]} q ${k / 2} ${-k / 2.4} ${k} 0 q ${k / 2} ${k / 2.4} ${k} 0`} />;
                })}
              </g>
            )}
            {/* old-map water-lining: rings echoing every coast */}
            {past &&
              [7, 4].map((k, i) => (
                <path key={k} d={path(LAND) ?? ''} fill="none" stroke={PAST.ink} strokeOpacity={0.16 + i * 0.1} strokeWidth={Math.max(2, R / 260) * k} strokeLinejoin="round" />
              ))}
            {past &&
              [7, 4].map((k) => (
                <path key={`m${k}`} d={path(LAND) ?? ''} fill="none" stroke={PAST.sea} strokeWidth={Math.max(2, R / 260) * (k - 1.4)} strokeLinejoin="round" />
              ))}
            {/* land: one silhouette, ink coastline only (no borders); colour bands by latitude */}
            <g filter="url(#coast)">
              <path d={path(LAND) ?? ''} fill={past ? PAST.land : 'url(#globe-landlat)'} />
            </g>
            {/* sunlit tops of the land */}
            <path d={path(LAND) ?? ''} fill={past ? '#FFFFFF' : LAND_HI} opacity={past ? 0.25 : 0.35} transform={`translate(${-R * 0.004} ${-R * 0.004})`} style={{mixBlendMode: 'screen'}} />
            {/* soft clouds on the sphere */}
            <g opacity={past ? 0 : clouds} style={{filter: `blur(${Math.max(3, R / 110)}px)`}}>
              {cloudSpots.flatMap((c) =>
                c.puffs.map((pf, j) => {
                  const ll: [number, number] = [c.ll[0] + pf.dx + cloudDrift, c.ll[1] + pf.dy];
                  if (!visible(ll)) return null;
                  const p = proj(ll)!;
                  const squash = Math.cos(geoDistance(ll, [lon, lat]));
                  return <ellipse key={`${c.i}-${j}`} cx={p[0]} cy={p[1]} rx={Math.min(260, R * 0.06) * pf.s} ry={Math.min(150, R * 0.034) * pf.s * (0.35 + squash * 0.65)} fill={past ? PAST.cloud : '#FFFFFF'} opacity={0.85} />;
                }),
              )}
            </g>
            {/* key light top-left, night side bottom-right */}
            <circle cx={cx} cy={cy} r={R} fill="url(#globe-light)" />
          </g>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={ink} strokeWidth={Math.max(3, Math.min(10, R / 120))} />
        </g>

        {past && R > 1200 && <g opacity={Math.min(1, (R - 1200) / 800)}><Compass x={1720} y={880} r={110} /></g>}
        {overlay && overlay((p) => (visible(p) ? (proj(p) as [number, number]) : null))}
        {pinPt && <Pin x={pinPt[0]} y={pinPt[1]} drop={pin!.drop ?? 0} ring={pin!.ring ?? 0.5} label={pin!.label} labelOpacity={pin!.labelOpacity ?? 1} scale={Math.min(1.6, Math.max(0.7, R / 700))} />}
      </svg>
      {past && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(90,55,20,0.4) 100%)', mixBlendMode: 'multiply'}} />}
      {frontClouds > 0 && <FrontClouds amount={frontClouds} color={past ? PAST.cloud : '#FFFFFF'} zoom={frontZoom} />}
      <Finish vignette={0.3} />
    </AbsoluteFill>
  );
};

/** Big soft clouds rushing past the lens: depth for the dive (foreground layer, out of focus). */
const FrontClouds: React.FC<{amount: number; color: string; zoom?: number}> = ({amount, color, zoom = 1}) => {
  // banks of cumulus anchored to the frame corners (they frame the subject; the centre stays clear)
  const banks: {x: number; y: number; k: number}[] = [{x: -60, y: -40, k: 1.2}, {x: 1980, y: 20, k: 1.0}, {x: 1960, y: 1120, k: 1.3}, {x: -40, y: 1100, k: 0.9}];
  const r = rng(23);
  return (
    <AbsoluteFill style={{opacity: amount}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
        {banks.map((b, i) => (
          <g key={i} style={{filter: 'blur(14px)'}}>
            {Array.from({length: 9}, (_, j) => {
              const a = r() * Math.PI * 2;
              const d = r() * 260 * b.k;
              return <circle key={j} cx={b.x + Math.cos(a) * d} cy={b.y + Math.sin(a) * d * 0.6} r={(120 + r() * 140) * b.k} fill={color} />;
            })}
          </g>
        ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Old-map compass rose (frame furniture for the sepia close-ups). */
const Compass: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`} opacity={0.75} stroke={PAST.ink} strokeWidth={3} fill="none">
    <circle r={r} />
    <circle r={r * 0.82} strokeDasharray="4 7" />
    {[0, 90, 180, 270].map((a) => (
      <path key={a} d={`M 0 ${-r * 0.95} L ${r * 0.14} 0 L 0 ${r * 0.14} L ${-r * 0.14} 0 Z`} transform={`rotate(${a})`} fill={a === 0 ? PAST.ink : 'none'} />
    ))}
    {[45, 135, 225, 315].map((a) => (
      <path key={a} d={`M 0 ${-r * 0.6} L ${r * 0.08} 0 L ${-r * 0.08} 0 Z`} transform={`rotate(${a})`} />
    ))}
    <text y={-r - 14} textAnchor="middle" fontFamily="Georgia, serif" fontSize={r * 0.34} fill={PAST.ink} stroke="none">N</text>
  </g>
);

/** The amber map pin: drop = 0 landed .. 1 high above; ring = 0..1 pulse radius. */
export const Pin: React.FC<{x: number; y: number; drop?: number; ring?: number; scale?: number; label?: string; labelOpacity?: number}> = ({x, y, drop = 0, ring = 0.5, scale = 1, label, labelOpacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {ring > 0 && (
      <>
        <ellipse cx={0} cy={0} rx={30 + ring * 70} ry={(30 + ring * 70) * 0.42} fill="none" stroke={C.logicAmber} strokeWidth={4} strokeDasharray="10 9" opacity={1 - ring * 0.6} />
        <ellipse cx={0} cy={0} rx={18} ry={7} fill={C.deepInk} opacity={0.35 * (1 - drop)} style={{filter: 'blur(2px)'}} />
      </>
    )}
    <g transform={`translate(0 ${-drop * 160})`} filter="url(#tlb-ink-L)">
      <path d="M 0 0 C -8 -22 -30 -40 -30 -66 A 30 30 0 1 1 30 -66 C 30 -40 8 -22 0 0 Z" fill={C.logicAmber} />
      <circle cx={0} cy={-66} r={12} fill={C.snow} />
    </g>
    {label && (
      <text opacity={labelOpacity} x={44} y={-58} fontFamily={TLB_FONT} fontWeight={800} fontSize={48} fill={C.snow} stroke={C.inkNavy} strokeWidth={10} paintOrder="stroke">{label}</text>
    )}
  </g>
);
