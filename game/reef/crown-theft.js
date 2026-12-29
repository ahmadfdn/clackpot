import { center, gold, socket } from './bite-patterns.js';
import { releaseRoyalPin } from './king-karat.js';
import { cashInRebound } from './gold-rebound.js';

export function pullGoldAndCutWire(s, dt) {
  const i = socket(s.x);
  const x = center(i);
  if (Math.abs(s.x-x)>38 || !gold(s.row[i]) || s.close>.74 || Math.abs(s.velocity)>160) {
    s.charge = 0;
    return;
  }
  s.charge += dt / (i===s.brace ? .49 : .36);
  if (s.charge<1) return;
  const wire = s.brace===i;
  const pin = s.row[i]==='K';
  if(pin){
    s.lastPin=s.time;
    releaseRoyalPin(s,i);
  }
  s.row[i] = '.';
  s.fresh[i]=s.time;
  if (wire) {
    s.brace = -1;
    s.severed=true;
  }
  if(s.level===1){
    for(const side of [-1,1]){
      if(s.row[i+side]==='C')s.fractures.push({i:i+side,side,at:s.time+.095});
    }
  }
  s.charge = 0;
  s.loot++;
  s.streak = Math.min(5,s.streak+1);
  s.longest = Math.max(s.longest,s.streak);
  s.comboTime = 3.4;
  const bounty = cashInRebound(s,i);
  const clear = !s.cleared && s.retracted===null && !s.row.some(gold);
  if(clear) {
    s.cleared=true;
    s.pearl = {x:x<640?1128:152,dir:x<640?-1:1};
  }
  const value = (wire?300:pin?250:150)*s.streak + (clear?1200:0) + bounty;
  s.score += value;
  s.tip = bounty?'RECLAIM +500':clear?'CLEAN SWEEP':wire?'WIRE CUT':'';
  s.tipUntil=s.time+.78;
  burst(s,x,368,'#ffcf35',22);
  s.sparks.push({x,y:350,vx:75,vy:-345,age:0,duration:.77,tooth:true});
  note(s,x,'+'+value,'#ffdf48');
  s.sounds.push(wire?'wire':'pluck');
  s.shake = 4;
  if (s.until>1.1) s.rush=Math.min(s.until-1.1,.09*s.streak);
}

export function crackSugar(s) {
  if(!s.fractures.length)return;
  const pending=[];
  for(const f of s.fractures) {
    if(f.at>s.time){pending.push(f);continue;}
    if(s.row[f.i]!=='C')continue;
    s.row[f.i]='.';
    s.fresh[f.i]=s.time;
    s.crystals++;
    s.score+=125;
    s.sounds.push('crystal');
    burst(s,center(f.i),320,'#ff9eed',18);
    note(s,center(f.i),'+125','#ffb6f8');
    pending.push({i:f.i+f.side,side:f.side,at:s.time+.12});
  }
  s.fractures=pending;
}

// Clearing every crown releases a rolling pearl. Chasing it across exposed
// enamel can restore one shell, but the jaws keep their original rhythm.
export function chasePearl(s,dt) {
  const p=s.pearl;
  if(!p)return;
  p.x+=p.dir*dt*280;
  if(p.x<152 || p.x>1128)p.dir*=-1;
  if(Math.abs(p.x-s.x)>43)return;
  const heal=s.lives<3;
  if(heal)s.lives++;
  else s.score+=750;
  s.pearl=null;
  note(s,s.x,heal?'+1 LIFE':'+750','#ffffff');
  burst(s,s.x,495,'#a9fffc',20);
  s.sounds.push('phase');
}

export function note(s,x,text,color) {
  s.notices.push({x,text,color,age:0});
}

export function burst(s,x,y,color,n) {
  for(let i=0;i<n;i++){
    const a = 2.4*i;
    const v = 90 + (i*71)%290;
    s.sparks.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a)-130,
      color,age:0,duration:.35+(i%7)*.06});
  }
}
