export const jaws = [
  {name:'First Bite', row:'FG.GFGFGF', period:3.5, tint:'#00709e'},
  {name:'Sugar Rush', row:'GCFGG.FCG', period:2.96, tint:'#92256b'},
  {name:'Live Wire', row:'FGAG.FCGG', period:2.75, tint:'#442ac4'},
  {name:'Hitchhikers', row:'GCF.AGFGG', period:2.6, tint:'#008175'},
  {name:'Gold Fever', row:'GFGCA.FGG', period:2.28, tint:'#af320e'}
];
export const center = i => 152 + 122*i;
export const socket = x => Math.max(0, Math.min(8,Math.round((x-152)/122)));
export const gold = type => type==='G' || type==='A';
export const stage = s => jaws[s.level];

export function newJaw(s) {
  const row = [...stage(s).row];
  if (s.mirror) row.reverse();
  s.row = row;
  s.brace = row.indexOf('A');
  s.charge = 0;
  s.sweep = null;
  s.bug = null;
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
    sounds:[], sparks:[], notices:[], shake:0, frozen:0, cause:'', over:false
  };
  newJaw(s);
  return s;
}
