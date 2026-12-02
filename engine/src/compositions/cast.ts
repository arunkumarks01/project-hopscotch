import {HostLook} from '../character/Host';

/** Candidate main host for "The Logic Behind". */
export const MAIN_HOST: HostLook = {
  body: 'regular',
  head: 'round',
  skin: 'tan',
  hair: 'short',
  hairColor: 'brown',
  facialHair: 'none',
  glasses: 'round',
  outfit: 'sweater',
};

/** Extras built from the same rig — only the parts differ. */
export const CAST: {look: HostLook; label: string}[] = [
  {look: MAIN_HOST, label: 'host · sweater · round glasses'},
  {look: {body: 'slim', head: 'oval', skin: 'porcelain', hair: 'long', hairColor: 'blonde', facialHair: 'none', glasses: 'none', outfit: 'labcoat'}, label: 'slim · long hair · lab coat'},
  {look: {body: 'broad', head: 'square', skin: 'deep', hair: 'bald', hairColor: 'black', facialHair: 'beard', glasses: 'none', outfit: 'suit'}, label: 'broad · bald · beard · suit'},
  {look: {body: 'regular', head: 'round', skin: 'brown', hair: 'curly', hairColor: 'black', facialHair: 'none', glasses: 'square', outfit: 'hoodie'}, label: 'curly · square glasses · hoodie'},
  {look: {body: 'slim', head: 'oval', skin: 'light', hair: 'bun', hairColor: 'auburn', facialHair: 'none', glasses: 'none', outfit: 'tshirt'}, label: 'slim · bun · t-shirt'},
  {look: {body: 'broad', head: 'round', skin: 'light', hair: 'sidePart', hairColor: 'gray', facialHair: 'mustache', glasses: 'round', outfit: 'suit'}, label: 'broad · side part · mustache'},
  {look: {body: 'regular', head: 'square', skin: 'brown', hair: 'spiky', hairColor: 'black', facialHair: 'stubble', glasses: 'none', outfit: 'tshirt'}, label: 'spiky · stubble · t-shirt'},
  {look: {body: 'regular', head: 'oval', skin: 'tan', hair: 'short', hairColor: 'black', facialHair: 'none', glasses: 'none', outfit: 'labcoat'}, label: 'short hair · lab coat'},
];
