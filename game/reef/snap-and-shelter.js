import { center, socket, stage } from './bite-patterns.js';
import { burst, note } from './crown-theft.js';
import { markAmbush, dangerAt, crushParasite } from './parasite-trap.js';
import { braceForCrown } from './king-karat.js';

export function biteCountdown(s,dt) {
  const before = s.until;
  s.until -= dt+s.rush;
  s.rush=0;
  if(before>1.24 && s.until<=1.24) markAmbush(s);
  if(before>.85 && s.until<=.85) s.sounds.push('rattle');
  const u = s.until;
  s.close = u>.25 ? 0 : u>0 ? (1-u/.25)**3 : u>-.13 ? 1 : Math.max(0,1+(u+.13)/.31)**2;
  if(before>0 && u<=0) {
    const i = socket(s.x);
    const cause = dangerAt(s,i);
    s.shake = 9;
    s.frozen = .05;
    s.bite++;
    s.sounds.push('chomp');
    crushParasite(s);
    for(let i=0;i<s.row.length;i++){
      if(s.row[i]!=='.') burst(s,center(i),540,'#ffb764',7);
    }
    if(cause && !s.invincible) {
      s.cause = cause;
      s.lives--;
      s.invincible = 1.1;
      s.streak = 0;
      s.sounds.push('hit');
      burst(s,s.x,485,'#ff496c',21);
      note(s,s.x,'OUCH!','#ff6a80');
      if(!s.lives) s.over = true;
    } else if(!cause) {
      braceForCrown(s);
      s.score+=100;
      s.dodges++;
      note(s,s.x,'+100','#62fff4');
      burst(s,s.x,520,'#62fff4',12);
    }
  }
  if(u<=-.44) {
    s.row.forEach((t,i)=>{
      if(t==='C' && s.level!==1){
        s.row[i]='.';
        burst(s,center(i),340,'#d5ffff',14);
      }
    });
    s.period = stage(s).period - .07*s.streak - (s.bite%2)*.16;
    s.until += s.period;
    s.bug = s.sweep = null;
    s.brood=[];
  }
}
