// Ported from vidforge (the owner's own project): 30 hand-designed countryball faces. Hollow white eyes with a dark
// outline and NO pupils — symbol eyes (X, hearts, stars, spirals, $) and sunglasses are the only exceptions.
// Coordinate space: ball centre (175,150), radius 80, in a 350x340 box.
// SVG face data for all 30 Countryball expression presets.
// Coordinate space: ball center cx=175, cy=150, r=80 in a 350×340 viewBox.
// Variables used in templates:
//   E = eye fill (white)
//   B = eye stroke (near-black)
//   eye = common eye attributes

const E = 'white'
const B = '#0a0d10'
const eye = `fill="${E}" stroke="${B}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"`

export const CB_EXPRESSION_IDS = [
  'geometric-flex',
  'squint-smirk',
  'wide-shock',
  'monocle-intellect',
  'spiral-dizzy',
  'crescent-smug',
  'teardrop-sob',
  'heart-smitten',
  'x-eyes-dead',
  'star-eyes-hype',
  'sleepy-half-mast',
  'angry-slant',
  'derp-wall-eye',
  'unamused-flat',
  'pleading-puppy',
  'shifty-glance',
  'nerd-squint',
  'eyebrow-raise',
  'sunglasses-cool',
  'dollar-sign-greed',
  'puddle-meltdown',
  'grinding-rage',
  'left-facing-combat',
  'right-facing-combat',
  'aviator-flex',
  'neutral',
  'happy',
  'sad',
  'scared',
  'wince',
] as const

export type CountryballExpressionId = typeof CB_EXPRESSION_IDS[number]

interface ExpressionPreset {
  id: CountryballExpressionId
  label: string
  face: string
}

export const CB_PRESETS: ExpressionPreset[] = [
  {
    id: 'geometric-flex',
    label: 'Geometric Flex',
    face: `
      <path d="M 132,108 L 165,122 A 18 18 0 1 1 132 108 Z" ${eye}/>
      <path d="M 188,104 L 225,115 A 18 18 0 1 1 188 104 Z" ${eye}/>
      <path d="M 148,174 L 160,182 L 175,178 L 190,182 L 202,174" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'squint-smirk',
    label: 'Squint Smirk',
    face: `
      <path d="M 128,115 Q 148,108 165,118" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 185,112 Q 205,105 222,115" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 148,170 Q 168,185 202,172" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'wide-shock',
    label: 'Wide Shock',
    face: `
      <ellipse cx="148" cy="120" rx="22" ry="24" ${eye}/>
      <ellipse cx="202" cy="120" rx="22" ry="24" ${eye}/>
      <ellipse cx="175" cy="175" rx="18" ry="14" fill="${B}"/>
    `,
  },
  {
    id: 'monocle-intellect',
    label: 'Monocle Intellect',
    face: `
      <ellipse cx="148" cy="118" rx="18" ry="20" ${eye}/>
      <ellipse cx="204" cy="115" rx="24" ry="26" fill="none" stroke="${B}" stroke-width="5.5"/>
      <ellipse cx="204" cy="115" rx="16" ry="18" ${eye}/>
      <line x1="228" y1="128" x2="238" y2="148" stroke="${B}" stroke-width="4.5"/>
      <path d="M 148,172 Q 175,188 202,172" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'spiral-dizzy',
    label: 'Spiral Dizzy',
    face: `
      <path d="M 148,118 m 0,-12 a 12,12 0 1,1 -0.1,0 a 8,8 0 1,0 0.1,0 a 4,4 0 1,1 -0.1,0" fill="none" stroke="${B}" stroke-width="4.5"/>
      <path d="M 202,118 m 0,-12 a 12,12 0 1,1 -0.1,0 a 8,8 0 1,0 0.1,0 a 4,4 0 1,1 -0.1,0" fill="none" stroke="${B}" stroke-width="4.5"/>
      <path d="M 155,175 Q 175,165 195,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'crescent-smug',
    label: 'Crescent Smug',
    face: `
      <path d="M 128,112 A 20,20 0 0,0 168,112 Z" fill="${E}" stroke="${B}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 182,108 A 20,20 0 0,0 222,108 Z" fill="${E}" stroke="${B}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 155,173 Q 185,186 205,170" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'teardrop-sob',
    label: 'Teardrop Sob',
    face: `
      <ellipse cx="148" cy="118" rx="18" ry="20" ${eye}/>
      <ellipse cx="202" cy="118" rx="18" ry="20" ${eye}/>
      <path d="M 140,140 Q 148,162 148,172 Q 156,178 148,172" fill="#6ec6f5" stroke="none"/>
      <path d="M 202,140 Q 210,162 210,172 Q 202,178 194,172 Q 202,162 202,140" fill="#6ec6f5"/>
      <path d="M 155,178 Q 175,168 195,178" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'heart-smitten',
    label: 'Heart Smitten',
    face: `
      <path d="M 136,110 C 136,103 144,99 148,106 C 152,99 160,103 160,110 C 160,117 148,126 148,126 C 148,126 136,117 136,110 Z" fill="#ff3366" stroke="${B}" stroke-width="3"/>
      <path d="M 190,107 C 190,100 198,96 202,103 C 206,96 214,100 214,107 C 214,114 202,123 202,123 C 202,123 190,114 190,107 Z" fill="#ff3366" stroke="${B}" stroke-width="3"/>
      <path d="M 155,175 Q 175,192 196,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'x-eyes-dead',
    label: 'X-Eyes Dead',
    face: `
      <line x1="132" y1="102" x2="162" y2="132" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="162" y1="102" x2="132" y2="132" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="188" y1="102" x2="218" y2="132" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="218" y1="102" x2="188" y2="132" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 155,178 Q 175,168 195,178" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'star-eyes-hype',
    label: 'Star Eyes Hype',
    face: `
      <polygon points="148,96 153,110 168,110 156,119 161,133 148,124 135,133 140,119 128,110 143,110" fill="#ffd700" stroke="${B}" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="202,93 207,107 222,107 210,116 215,130 202,121 189,130 194,116 182,107 197,107" fill="#ffd700" stroke="${B}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 152,175 Q 175,195 198,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'sleepy-half-mast',
    label: 'Sleepy Half-Mast',
    face: `
      <path d="M 130,122 A 18,17 0 0,0 166,122 Z" fill="${E}" stroke="${B}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 184,119 A 18,17 0 0,0 220,119 Z" fill="${E}" stroke="${B}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 155,178 Q 175,172 195,178" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'angry-slant',
    label: 'Angry Slant',
    face: `
      <ellipse cx="148" cy="122" rx="18" ry="20" ${eye}/>
      <ellipse cx="202" cy="122" rx="18" ry="20" ${eye}/>
      <line x1="126" y1="100" x2="168" y2="112" stroke="${B}" stroke-width="7" stroke-linecap="round"/>
      <line x1="182" y1="112" x2="224" y2="100" stroke="${B}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 152,178 Q 165,172 175,176 Q 185,172 198,178" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'derp-wall-eye',
    label: 'Derp Wall-Eye',
    face: `
      <ellipse cx="144" cy="122" rx="22" ry="25" ${eye}/>
      <ellipse cx="208" cy="114" rx="14" ry="16" ${eye}/>
      <path d="M 150,180 Q 162,190 175,185 Q 188,190 200,180" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'unamused-flat',
    label: 'Unamused Flat',
    face: `
      <line x1="130" y1="118" x2="166" y2="118" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="184" y1="118" x2="220" y2="118" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="152" y1="176" x2="198" y2="176" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'pleading-puppy',
    label: 'Pleading Puppy',
    face: `
      <ellipse cx="148" cy="120" rx="25" ry="29" ${eye}/>
      <ellipse cx="202" cy="120" rx="25" ry="29" ${eye}/>
      <line x1="130" y1="105" x2="148" y2="112" stroke="${B}" stroke-width="5" stroke-linecap="round"/>
      <line x1="166" y1="112" x2="182" y2="105" stroke="${B}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 158,177 Q 175,190 192,177" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'shifty-glance',
    label: 'Shifty Glance',
    face: `
      <ellipse cx="148" cy="120" rx="19" ry="13" ${eye}/>
      <ellipse cx="202" cy="120" rx="19" ry="13" ${eye}/>
      <path d="M 126,106 L 170,112" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 180,112 L 224,106" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 155,175 Q 175,170 195,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'nerd-squint',
    label: 'Nerd Squint',
    face: `
      <ellipse cx="148" cy="118" rx="20" ry="22" fill="none" stroke="${B}" stroke-width="5.5"/>
      <ellipse cx="202" cy="118" rx="20" ry="22" fill="none" stroke="${B}" stroke-width="5.5"/>
      <ellipse cx="148" cy="118" rx="14" ry="16" ${eye}/>
      <ellipse cx="202" cy="118" rx="14" ry="16" ${eye}/>
      <line x1="168" y1="118" x2="182" y2="118" stroke="${B}" stroke-width="4"/>
      <line x1="128" y1="118" x2="114" y2="124" stroke="${B}" stroke-width="4" stroke-linecap="round"/>
      <line x1="222" y1="118" x2="236" y2="124" stroke="${B}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 155,175 Q 175,190 195,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'eyebrow-raise',
    label: 'Eyebrow Raise',
    face: `
      <ellipse cx="148" cy="122" rx="18" ry="20" ${eye}/>
      <ellipse cx="202" cy="118" rx="18" ry="20" ${eye}/>
      <path d="M 128,100 Q 148,90 168,100" fill="none" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 182,92 Q 202,86 222,96" fill="none" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 152,174 Q 175,188 198,174" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'sunglasses-cool',
    label: 'Sunglasses Cool',
    face: `
      <rect x="122" y="104" width="62" height="36" rx="10" fill="#bfd9f2" stroke="${B}" stroke-width="6"/>
      <rect x="166" y="104" width="62" height="36" rx="10" fill="#bfd9f2" stroke="${B}" stroke-width="6"/>
      <path d="M 132,116 L 146,112 M 176,116 L 190,112" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
      <line x1="116" y1="118" x2="122" y2="118" stroke="${B}" stroke-width="4.5"/>
      <line x1="228" y1="118" x2="234" y2="118" stroke="${B}" stroke-width="4.5"/>
      <path d="M 152,178 Q 175,195 198,178" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'dollar-sign-greed',
    label: 'Dollar Sign Greed',
    face: `
      <text x="140" y="136" font-size="34" font-weight="900" fill="${B}" text-anchor="middle" font-family="Arial,sans-serif">$</text>
      <text x="210" y="133" font-size="34" font-weight="900" fill="${B}" text-anchor="middle" font-family="Arial,sans-serif">$</text>
      <path d="M 150,175 Q 175,195 200,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'puddle-meltdown',
    label: 'Puddle Meltdown',
    face: `
      <path d="M 130,108 Q 148,102 148,118 Q 148,132 136,136 Q 130,138 128,130 Q 122,118 130,108 Z" ${eye}/>
      <path d="M 220,108 Q 202,102 202,118 Q 202,132 214,136 Q 220,138 222,130 Q 228,118 220,108 Z" ${eye}/>
      <path d="M 152,156 Q 159,166 167,156 Q 174,148 181,156 Q 188,166 196,156" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="148" cy="228" rx="24" ry="6" fill="#6ec6f5" opacity="0.55"/>
      <ellipse cx="202" cy="231" rx="20" ry="5" fill="#6ec6f5" opacity="0.45"/>
    `,
  },
  {
    id: 'grinding-rage',
    label: 'Grinding Rage',
    face: `
      <path d="M 126,112 Q 148,104 166,118" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="148" cy="122" rx="19" ry="13" fill="${E}" stroke="${B}" stroke-width="5.5"/>
      <path d="M 184,108 Q 202,100 224,114" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="202" cy="118" rx="19" ry="13" fill="${E}" stroke="${B}" stroke-width="5.5"/>
      <path d="M 148,166 L 202,166" fill="none" stroke="${B}" stroke-width="5"/>
      <rect x="148" y="160" width="54" height="18" rx="2" fill="${B}" opacity="0.08"/>
      <line x1="159" y1="160" x2="159" y2="184" stroke="${B}" stroke-width="3.5"/>
      <line x1="170" y1="160" x2="170" y2="184" stroke="${B}" stroke-width="3.5"/>
      <line x1="181" y1="160" x2="181" y2="184" stroke="${B}" stroke-width="3.5"/>
      <line x1="192" y1="160" x2="192" y2="184" stroke="${B}" stroke-width="3.5"/>
      <path d="M 159,88 L 165,95 L 159,101 L 165,108" fill="none" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'left-facing-combat',
    label: 'Left-Facing Combat',
    face: `
      <ellipse cx="208" cy="135" rx="20" ry="22" ${eye}/>
      <ellipse cx="172" cy="132" rx="13" ry="14" ${eye}/>
      <path d="M 188,172 Q 205,185 220,172" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 192,100 Q 205,90 215,98" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 230,118 Q 238,112 240,122 Q 238,128 232,128" fill="#6ec6f5" stroke="${B}" stroke-width="3"/>
    `,
  },
  {
    id: 'right-facing-combat',
    label: 'Right-Facing Combat',
    face: `
      <ellipse cx="142" cy="135" rx="20" ry="22" ${eye}/>
      <ellipse cx="178" cy="132" rx="13" ry="14" ${eye}/>
      <path d="M 130,172 Q 145,185 162,172" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 135,100 Q 145,90 158,98" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 120,118 Q 112,112 110,122 Q 112,128 118,128" fill="#6ec6f5" stroke="${B}" stroke-width="3"/>
    `,
  },
  {
    id: 'aviator-flex',
    label: 'Aviator Flex',
    face: `
      <path d="M 120,104 L 240,104" fill="none" stroke="${B}" stroke-width="4.5"/>
      <ellipse cx="148" cy="122" rx="24" ry="20" fill="#d4a84b" stroke="${B}" stroke-width="5"/>
      <ellipse cx="148" cy="122" rx="17" ry="14" fill="#7ec8e3" stroke="none" opacity="0.5"/>
      <ellipse cx="202" cy="122" rx="24" ry="20" fill="#d4a84b" stroke="${B}" stroke-width="5"/>
      <ellipse cx="202" cy="122" rx="17" ry="14" fill="#7ec8e3" stroke="none" opacity="0.5"/>
      <line x1="172" y1="118" x2="178" y2="118" stroke="${B}" stroke-width="4.5"/>
      <path d="M 155,175 Q 175,192 195,175" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'neutral',
    label: 'Neutral',
    face: `
      <ellipse cx="150" cy="122" rx="17" ry="20" ${eye}/>
      <ellipse cx="200" cy="122" rx="17" ry="20" ${eye}/>
      <path d="M 156,176 Q 175,182 194,176" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'happy',
    label: 'Happy',
    face: `
      <path d="M 130,126 Q 150,100 170,126" fill="none" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 180,126 Q 200,100 220,126" fill="none" stroke="${B}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 143,166 Q 175,204 207,166 Z" fill="${B}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 156,184 Q 175,196 194,184 Q 175,176 156,184 Z" fill="#e0556b" stroke="none"/>
    `,
  },
  {
    id: 'sad',
    label: 'Sad',
    face: `
      <ellipse cx="150" cy="124" rx="16" ry="19" ${eye}/>
      <ellipse cx="200" cy="124" rx="16" ry="19" ${eye}/>
      <path d="M 130,100 L 164,110" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 220,100 L 186,110" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 154,186 Q 175,168 196,186" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 207,146 Q 215,162 207,170 Q 199,162 207,146 Z" fill="#6ec6f5" stroke="${B}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'scared',
    label: 'Scared',
    face: `
      <ellipse cx="148" cy="118" rx="22" ry="26" ${eye}/>
      <ellipse cx="202" cy="118" rx="22" ry="26" ${eye}/>
      <path d="M 150,184 Q 158,172 166,184 T 182,184 T 200,184" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 236,96 Q 246,114 236,122 Q 226,114 236,96 Z" fill="#6ec6f5" stroke="${B}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'wince',
    label: 'Wince',
    face: `
      <path d="M 128,104 L 164,122 L 128,140" fill="none" stroke="${B}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 222,104 L 186,122 L 222,140" fill="none" stroke="${B}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 148,178 L 158,168 L 168,180 L 178,168 L 188,180 L 198,170 L 204,178" fill="none" stroke="${B}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
]

export function getExpression(id: CountryballExpressionId): ExpressionPreset {
  const found = CB_PRESETS.find(p => p.id === id)
  if (!found) throw new Error(`Unknown expression id: ${id}`)
  return found
}
