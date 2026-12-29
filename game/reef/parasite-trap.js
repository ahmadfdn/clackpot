import { socket, center, gold } from './bite-patterns.js';
import { burst, note } from './crown-theft.js';

export function markAmbush(s) {
  const player = socket(s.x);
  if(s.level===3) {
    // Surviving parasites split. New hatchlings march one socket toward
    // their marked landing site and lock in before the jaws close.
    s.bug=player;
    for(let n=0;n<s.hatch;n++){
      const dir=(s.bite+n)%2?1:-1;
      const target=player+dir*(1+n);
      if(target>=0 && target<9)s.brood.push({target,from:player});
    }
  }
  if(s.level===4){
    // A fixed left/right cadence leaves every pin exposed on alternate bites.
    s.sweep=(s.bite+Number(s.mirror))%2===0?8:0;
  } else if(s.level>=1 && s.bite%2===1){
    s.sweep = player<4 ? 0 : 8;
  }
  // Never trap the crab against the wall. Leave a reachable escape even
  // if the player has taken no crowns in this jaw yet.
  const escape = () => s.row.some((_,i)=>Math.abs(i-player)<=4 && !dangerAt(s,i));
  while(!escape() && s.brood.length)s.brood.pop();
  if(!escape()) s.sweep = null;
  // A regrowing tooth must never seal the only exit. A neighboring
  // brittle spot gives way, with the entire warning left to move.
  if(!escape()){
    const candidates = s.row.map((_,i)=>i)
      .filter(i=>Math.abs(i-player)<=4 && i!==s.bug)
      .filter(i=>s.row[i]==='F' || s.row[i]==='C')
      .filter(i=>s.level!==4 || Math.abs(i-4)!==1)
      .filter(i=>s.brace<0 || Math.abs(i-s.brace)>1)
      .sort((a,b)=>Math.abs(a-player)-Math.abs(b-player));
    if(candidates.length){
      const i=candidates[0];
      s.row[i]='.';
      s.fresh[i]=s.time;
      burst(s,center(i),330,'#82ecff',12);
    }
    // Retract an outer tooth for one bite instead of sacrificing a ruby
    // pin or either of the King's two breakable center fangs.
    if(!escape() && s.level===4){
      const exit=s.row.findIndex((t,i)=>t==='G' && Math.abs(i-player)<=4);
      if(exit>=0){
        s.retracted=exit;
        s.row[exit]='.';
        s.fresh[exit]=s.time;
        s.charge=0;
      }
    }
    if(!escape()) s.root=null;
  }
  if(!escape()) s.bug = null;
}

export function dangerAt(s,i) {
  if (s.root?.armed && s.root.lane===i) return 'Fang regrew';
  if (s.sweep!==null && Math.abs(s.sweep-i)<=2) return 'Tongue sweep';
  if (s.brace>=0 && Math.abs(i-s.brace)===1 && s.row[i]==='.') return 'Live wire';
  if (s.row[i]!=='.') return gold(s.row[i])?'Late grab':'Caught in the bite';
  if (s.bug===i || s.brood.some(p=>p.target===i)) return 'Parasite';
  return '';
}

export function crushParasite(s) {
  if(s.bug===null)return;
  const survivors=[];
  for(const i of [s.bug,...s.brood.map(p=>p.target)]){
    if(s.row[i]==='.' || socket(s.x)===i){
      survivors.push(i);
      continue;
    }
    s.bugs++;
    s.score+=450;
    note(s,center(i),'TRAP +450','#a1ff5c');
    burst(s,center(i),495,'#97ff4d',16);
    s.sounds.push('trap');
  }
  s.hatch=survivors.length?Math.min(2,s.hatch+1):0;
  s.bug=survivors.shift()??null;
  s.brood=survivors.map(target=>({target,from:target}));
}
