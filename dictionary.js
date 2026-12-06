// Hunspell Latvian data (LGPL-2.1), nspell (MIT). Version-pinned CDN.
const base='https://cdn.jsdelivr.net/npm/dictionary-lv@2.0.0/';
let spell, loading;
export const normalizeWord=w=>String(w).trim().normalize('NFC').toLocaleLowerCase('lv');
async function text(url){const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);return r.text()}
export function loadDictionary(){if(spell)return Promise.resolve();if(!loading)loading=(async()=>{const [mod,aff,dic]=await Promise.all([import('https://cdn.jsdelivr.net/npm/nspell@2.1.5/+esm'),text(base+'index.aff'),text(base+'index.dic')]);const engine=mod.default({aff,dic});if(!engine.correct('māja'))throw Error('Vārdnīcas pašpārbaude neizdevās');spell=engine})().catch(e=>{loading=null;throw e});return loading}
export function checkWord(input){if(!spell)throw Error('Vārdnīca nav ielādēta.');const w=normalizeWord(input);if(!/^[aābcčdeēfgģhiījkķlļmnņoprsštuūvzž]{2,15}$/u.test(w))return 'blocked';if(spell.correct(w))return 'valid';const title=w[0].toLocaleUpperCase('lv')+w.slice(1);if(spell.correct(title)||spell.correct(w.toLocaleUpperCase('lv')))return 'blocked';return 'unknown'}
