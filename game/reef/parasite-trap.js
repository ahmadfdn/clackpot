import { socket, center, gold } from './bite-patterns.js';
import { burst, note } from './crown-theft.js';

export function markAmbush(s) {
  const player = socket(s.x);
  if(s.level>=3) s.bug = player;
  if(s.level===4 || (s.level>=1 && s.bite%2===1)){
    s.sweep = player<4 ? 0 : 8;
  }
  // Never trap the crab against the wall. Leave a reachable escape even
  // if the player has taken no crowns in this jaw yet.
  const escape = () => s.row.some((_,i)=>Math.abs(i-player)<=4 && !dangerAt(s,i));
  if(!escape()) s.sweep = null;
  if(!escape()){
    const exit = s.row.findIndex((t,i)=>Math.abs(i-player)<=3 &&
      (t==='F'||t==='C') && (s.brace<0 || Math.abs(i-s.brace)>1));
    if(exit>=0) {
      s.row[exit]='.';
      burst(s,center(exit),330,'#82ecff',12);
    }
  }
  if(!escape()) s.bug = null;
}

export function dangerAt(s,i) {
  if (s.sweep!==null && Math.abs(s.sweep-i)<=2) return 'Tongue sweep';
  if (s.brace>=0 && Math.abs(i-s.brace)===1 && s.row[i]==='.') return 'Live wire';
  if (s.row[i]!=='.') return gold(s.row[i])?'Late grab':'Caught in the bite';
  if (s.bug===i) return 'Parasite';
  return '';
}

export function crushParasite(s) {
  if(s.bug!==null && s.row[s.bug]!=='.' && socket(s.x)!==s.bug){
    s.bugs++;
    s.score+=450;
    note(s,center(s.bug),'TRAP +450','#a1ff5c');
    burst(s,center(s.bug),495,'#97ff4d',16);
    s.sounds.push('trap');
    s.bug=null;
  }
}
