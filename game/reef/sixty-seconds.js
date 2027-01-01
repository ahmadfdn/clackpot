import { catchOrDodge } from './king-karat.js';
import { pullGoldAndCutWire, chasePearl, crackSugar } from './crown-theft.js';
import { biteCountdown } from './snap-and-shelter.js';
import { center, socket, newJaw } from './bite-patterns.js';

export const tick = 1/120;
export function advanceJawHeist(s,direction) {
  if(s.over) return;
  s.time = Math.min(60,s.time+tick);
  if(s.time>60-1e-8) {
    s.time=60;
    if(s.crown==='loose')s.crown='missed';
    s.over = true;
    s.cause='Escaped';
    s.score+=s.lives*500;
    return;
  }
  if(s.time>=(s.level+1)*12) {
    s.level++;
    newJaw(s);
    s.sounds.push('phase');
  }
  s.invincible = Math.max(0,s.invincible-tick);
  s.shake = Math.max(0,s.shake-65*tick);
  s.comboTime = Math.max(0,s.comboTime-tick);
  if(!s.comboTime) s.streak=0;
  for(const p of s.sparks) {
    p.age+=tick;
    p.x+=p.vx*tick;
    p.y+=p.vy*tick;
    p.vy+=770*tick;
  }
  s.sparks = s.sparks.filter(p=>p.age<p.duration);
  s.notices = s.notices.filter(p=>{
    p.age+=tick;
    const departing=s.crown==='loose' && p.x!==640 && p.text.startsWith('+') &&
      p.text!=='+100' && Math.abs(s.velocity)>600;
    return p.age<(departing?.1:.8);
  });
  if(s.frozen>0) {
    s.frozen-=tick;
    catchOrDodge(s);
    return;
  }
  s.velocity = direction*640;
  if(!direction) {
    const delta = center(socket(s.x))-s.x;
    s.velocity = Math.sign(delta)*Math.min(490,Math.abs(delta)/tick);
  }
  s.x = Math.min(center(8),Math.max(center(0),s.x+tick*s.velocity));
  pullGoldAndCutWire(s,tick);
  chasePearl(s,tick);
  crackSugar(s);
  biteCountdown(s,tick);
  if(s.over && s.crown==='loose')s.crown='missed';
  if(!s.over)catchOrDodge(s);
}

export { advanceJawHeist as advance };
