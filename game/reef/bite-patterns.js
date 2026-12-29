export const jaws = [
  {name:'The Guzzler', row:'FG.GFGFGF', period:3.5, tint:'#00709e'},
  {name:'Candy Crusher', row:'GCCGG.CCG', period:2.96, tint:'#be297f'},
  {name:'Shockjaw', row:'F.AG.GCGG', period:2.75, tint:'#215ad8'},
  {name:'Parasite Queen', row:'GCF.GGFGG', period:2.6, tint:'#008175'},
  {name:'King Karat', row:'G.KFKFKFG', period:2.28, tint:'#c93b0b'}
];
export const center = i => 152 + 122*i;
export const socket = x => Math.max(0, Math.min(8,Math.round((x-152)/122)));
export const gold = type => type==='G' || type==='A' || type==='K';
export const stage = s => jaws[s.level];
export const toothKinds = new Set(jaws.flatMap(jaw=>[...jaw.row]).filter(type=>type!=='.')).size;

export function newJaw(s) {
  const row = [...stage(s).row];
  if (s.mirror) row.reverse();
  s.row = row;
  s.root = null;
  s.retracted = null;
  s.shelter = -1;
  s.gilded = new Set();
  s.cleared = false;
  s.brace = row.indexOf('A');
  s.charge = 0;
  s.sweep = null;
  s.bug = null;
  s.brood = [];
  s.hatch = 0;
  s.fractures = [];
  s.rush = 0;
  s.fresh = Array(9).fill(-10);
  s.bite = 0;
  s.close = 0;
  s.period = stage(s).period;
  s.until = s.period;
  s.phaseStart = s.time;
  s.tip = '';
  s.pearl = null;
}

export function dive(mirror=false) {
  const s = {
    x:640, velocity:0, time:0, level:0, lives:3, invincible:0, mirror,
    score:0, loot:0, streak:0, longest:0, comboTime:0, bugs:0, dodges:0,
    sounds:[], sparks:[], notices:[], shake:0, frozen:0, cause:'', over:false,
    pins:[], crown:'locked', dropAt:0, crystals:0, severed:false,
    strikes:0, reclaims:0,
    braced:false, shattered:0, smashTime:-10, fractureAt:-10, fractureBonus:0
  };
  newJaw(s);
  return s;
}
