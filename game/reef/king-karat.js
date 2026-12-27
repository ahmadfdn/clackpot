import { center, socket } from './bite-patterns.js';

export function releaseRoyalPin(s,i) {
  s.pins.push(i);
  if(s.pins.length!==3)return;
  s.crown='loose';
  // The middle pin is always a socket by now. Give the crab enough time
  // to cross from an outer pin. The 60-second deadline still applies.
  s.dropAt=s.time+Math.max(1.38,s.until+.12);
  s.sounds.push('loose');
}

export function crownFlight(s) {
  const duration=Math.min(1.34,Math.max(.01,s.dropAt-s.lastPin));
  const u=Math.max(0,Math.min(1,1-(s.dropAt-s.time)/duration));
  const arc=Math.sin(u*Math.PI);
  const side=s.pins[2]===2?-1:1;
  return {
    x:center(4)+side*47*arc,
    y:149+271*u*u-32*arc,
    angle:side*(.17+.27*arc)*(1-u),
    scale:.94-.36*u+.18*arc
  };
}

export function catchOrDodge(s) {
  if(s.crown!=='loose' || s.time<s.dropAt)return;
  if(socket(s.x)!==4){
    s.crown='missed';
    s.sounds.push('chomp');
    return;
  }
  if(Math.abs(s.velocity)>1 || Math.abs(s.x-center(4))>15){
    s.crown='crash';
    s.shake=10;
    s.sounds.push('hit');
    s.streak=0;
    s.lives--;
    s.invincible=1;
    s.cause='Crown crash';
    if(!s.lives)s.over=true;
    return;
  }
  s.crown='worn';
  s.score+=3000;
  s.sounds.push('crowned');
  s.notices.push({x:s.x,text:'+3,000',color:'#ffed66',age:0});
  s.shake=6;
}

export function grade(s) {
  if(s.crown==='worn' && s.lives>0){
    return s.loot>=18 && s.longest===5 && s.lives===3 ?
      ['S+','King of Karats']:['S','Crown Thief'];
  }
  if(s.lives>0 && s.loot>=12)return ['A','Gold Bandit'];
  if(s.lives>0 || s.loot>=8)return ['B','Tooth Snatcher'];
  return ['C','Shell Rookie'];
}
