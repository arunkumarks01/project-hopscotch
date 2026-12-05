// Look-development stills for The Logic Behind (render with scripts/lookdev.mjs).
import React from 'react';
import {CanoeVoyage, GlobePacific, GlobeRoute, IslandRemembers, LivingRoom, StoneSale, SunsetMemory, TwelveFeet} from './Chapter1';
import {ACT, st} from './cast';
import {Classroom} from './Classroom';
import {Globe, YAP} from './Globe';
import {InkDefs} from './look';
import {MouthSheet} from './MouthSheet';
import {HoloCoin, PropsSheet} from './Props';
import {YapAerial, YapFamily, YapPath} from './Yap';
import {UnderDescent, UnderStone} from './Underwater';
import {CharacterSheet} from './StyleSheet';
import {Ch2Card, Ch2CastSheet, ShopWallet} from './Chapter2';
import {BankerDesk, City2008, CopyPaste, DoubleSpend, Everybody, MoneyJar, SatoshiRoom, StraightToAnyone, Vault} from './Chapter2Sets';
import {Blocks, Busted, Ch3Card, ChainLong, ClassCopies, CloakNeighborhood, CodesIsh, GlobeNight, MaskNeighborhood, MiaPays, Overhead, RejectedGag, RulesPoster, TraceBack, Universe, WalletKey} from './Chapter3';
import {BarberStreet, Ch1Card, HaircutGag, MarketCastSheet, MarketTable, MarketWide, ShoeShopOTS} from './Market';

/** 0.3 s "Guess what. I'm rich.": wide, Sam up on his chair, Mia reading, the class around them. */
const ClassWide: React.FC = () => (
  <Classroom sam={st(ACT.braggart, 'proud', {viseme: 'C'})} mia={st(ACT.reading, 'deadpan')} />
);
/** 4.7 s "I can't. It's...": two-shot, Sam's proud EMPTY hand, Mia's eyes slide up to it. */
const ClassHand: React.FC = () => (
  <Classroom
    cam={{z: 1.75, fx: 1010, fy: 600, blurBoost: 1}}
    sam={st(ACT.emptyHand, 'smug')}
    mia={st({...ACT.reading, lookX: -1, lookY: -0.9, headTilt: -3}, 'deadpan')}
  />
);
/** 7.6 s "And honestly? Mia has a point.": truck right, the host leans into the doorway. */
const ClassDoor: React.FC = () => (
  <Classroom
    cam={{z: 1.3, fx: 1420, fy: 560, blurBoost: 1}}
    sam={st(ACT.emptyHand, 'awkward')}
    mia={st({...ACT.reading, headTilt: 9, lookX: 0.5, lookY: 0}, 'smug')}
    host={st(ACT.lean, 'smug', {viseme: 'C'})}
  />
);

/** 10.0-11.7 s "How can something you can't even touch… be worth thousands?": the hologram coin over
 *  Sam's palm, his other hand swiping through it; the "$1,000s" tag spins up. Slow dolly in. */
const ClassCoin: React.FC = () => (
  <Classroom
    cam={{z: 1.9, fx: 880, fy: 560, blurBoost: 1}}
    sam={st({...ACT.emptyHand, armR: {...ACT.emptyHand.armR, hand: 'fist'}, lookX: 0.7, lookY: -0.5}, 'surprised')}
    mia={st({...ACT.reading, lookX: -1, lookY: -0.9, headTilt: -3}, 'deadpan')}
    overlay={<HoloCoin x={874} y={662} r={50} spin={0.2} price={1} beam={false} />}
  />
);

/** 13.9 s "people have done this before": out of the window into space, the Earth turns into view. */
const GlobeSpace: React.FC = () => (<><InkDefs /><Globe lon={75} lat={12} R={360} cx={1040} cy={560} /></>);
/** 16.4 s "Over a hundred years ago": old-map sepia, turning to the Pacific. */
const GlobePast: React.FC = () => (<><InkDefs /><Globe lon={140} lat={8} R={470} past /></>);
/** 17.6 s "on a tiny island": diving in, the pin lands on Yap. */
const GlobePin: React.FC = () => (<><InkDefs /><Globe lon={135.5} lat={11} R={2700} cx={960} cy={560} past pin={{at: YAP, drop: 0, ring: 0.6, label: 'YAP'}} clouds={0.55} stars={false} frontClouds={0.75} /></>);

export const LOOKDEV: {id: string; component: React.FC; frames?: number}[] = [
  {id: 'LD-01-CastSheet', component: CharacterSheet},
  {id: 'LD-01b-MouthShapes', component: MouthSheet},
  {id: 'LD-02-Classroom-Wide', component: ClassWide},
  {id: 'LD-03-Classroom-EmptyHand', component: ClassHand},
  {id: 'LD-04-Classroom-HostDoor', component: ClassDoor},
  {id: 'LD-04b-Classroom-HoloCoin', component: ClassCoin},
  {id: 'LD-05-Globe-Space', component: GlobeSpace},
  {id: 'LD-06-Globe-Past', component: GlobePast},
  {id: 'LD-07-Globe-PinYap', component: GlobePin},
  {id: 'LD-08-Yap-Dive', component: YapAerial},
  {id: 'LD-09-Yap-Path', component: YapPath},
  {id: 'LD-10-Yap-Family', component: YapFamily},
  {id: 'LD-11-Under-Descent', component: UnderDescent},
  {id: 'LD-12-Under-Stone', component: UnderStone},
  {id: 'LD-13-Props', component: PropsSheet},
  // chapter 1 (2026-12-04)
  {id: 'LD-14-Ch1-Cast', component: MarketCastSheet},
  {id: 'LD-15-Ch1-Card', component: Ch1Card},
  {id: 'LD-16-Market-Wide', component: MarketWide},
  {id: 'LD-17-Market-ShoeShop', component: ShoeShopOTS},
  {id: 'LD-18-Market-Haircut', component: HaircutGag},
  {id: 'LD-19-Market-Barbers', component: BarberStreet},
  {id: 'LD-20-Market-Table', component: MarketTable},
  {id: 'LD-21-Globe-Pacific', component: GlobePacific},
  {id: 'LD-22-Globe-Route', component: GlobeRoute},
  {id: 'LD-23-Yap-TwelveFeet', component: TwelveFeet},
  {id: 'LD-24-LivingRoom-Bonk', component: LivingRoom},
  {id: 'LD-25-Canoe-Voyage', component: CanoeVoyage},
  {id: 'LD-26-Yap-Sale', component: StoneSale},
  {id: 'LD-27-Yap-Remembers', component: IslandRemembers},
  {id: 'LD-28-Shore-Sunset', component: SunsetMemory},
  // chapter 2 (2026-12-05)
  {id: 'LD-29-Ch2-Cast', component: Ch2CastSheet},
  {id: 'LD-30-Ch2-Card', component: Ch2Card},
  {id: 'LD-31-Shop-Wallet', component: ShopWallet},
  {id: 'LD-32-Money-Jar', component: MoneyJar},
  {id: 'LD-33-Vault', component: Vault},
  {id: 'LD-34-Banker-Desk', component: BankerDesk},
  {id: 'LD-35-City-2008', component: City2008},
  {id: 'LD-36-Satoshi-Room', component: SatoshiRoom},
  {id: 'LD-37-Straight-To-Anyone', component: StraightToAnyone},
  {id: 'LD-38-Copy-Paste', component: CopyPaste},
  {id: 'LD-39-Double-Spending', component: DoubleSpend},
  {id: 'LD-40-Everybody', component: Everybody},
  // chapter 3, "A notebook everyone checks" (2026-12-05)
  {id: 'LD-41-Ch3Card', component: Ch3Card},
  {id: 'LD-42-ClassCopies', component: ClassCopies},
  {id: 'LD-43-MiaPays', component: MiaPays},
  {id: 'LD-44-Universe', component: Universe},
  {id: 'LD-45-RulesPoster', component: RulesPoster},
  {id: 'LD-46-Rejected', component: RejectedGag},
  {id: 'LD-47-Overhead', component: Overhead},
  {id: 'LD-48-GlobeNight', component: GlobeNight},
  {id: 'LD-49-Blocks', component: Blocks},
  {id: 'LD-50-Busted', component: Busted},
  {id: 'LD-51-ChainLong', component: ChainLong},
  {id: 'LD-52-WalletKey', component: WalletKey},
  {id: 'LD-53-CodesIsh', component: CodesIsh},
  {id: 'LD-54-TraceBack', component: TraceBack},
  {id: 'LD-55-Mask', component: MaskNeighborhood},
  {id: 'LD-55b-Cloak', component: CloakNeighborhood},
];
