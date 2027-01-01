import { center, socket } from './bite-patterns.js';

const crownValue=3000, fangValue=500;

export function crownHaul(s){
  return s.fractureBonus+s.shattered*fangValue+(s.crown==='worn'?crownValue:0);
}

export function atRestInCenter(s){
  return Math.abs(s.velocity)<=1 && Math.abs(s.x-center(4))<=15;
}

export const ranks = {
  'S+':'King of Karats', S:'Crown Thief', A:'Gold Bandit', B:'Tooth Snatcher', C:'Shell Rookie'
};

// Only the bite between unlocking the crown and catching it stores force.
// A later catch is still worth the crown if the player dodged elsewhere.
export function braceForCrown(s) {
  if(s.crown!=='loose' || socket(s.x)!==4)return;
  s.braced=true;
  s.sounds.push('brace');
  // A dead-center block cracks the enamel on impact. A clean catch
  // afterwards still knocks the broken teeth completely out of the jaw.
  if(s.fractureBonus || !atRestInCenter(s))return;
  if(s.row[3]!=='F' || s.row[5]!=='F')return;
  s.fractureAt=s.time;
  s.fractureBonus=2500;
  s.score+=s.fractureBonus;
  s.sounds.push('crystal');
}

function splitFangs(s) {
  if(!s.braced)return;
  for(const lane of [3,5]){
    if(s.row[lane]!=='F')continue;
    s.row[lane]='.';
    s.fresh[lane]=s.time;
    s.shattered++;
    s.score+=fangValue;
    for(let i=0;i<10;i++){
      s.sparks.push({
        x:center(lane), y:295+i*6, vx:(lane-4)*(155+43*i),
        vy:-260+(i*89)%399, duration:.6+i*.018, age:0, shard:true
      });
    }
  }
  if(s.shattered){
    s.smashTime=s.time;
    s.sounds.push('shatter');
  }
}

export function releaseRoyalPin(s,i) {
  s.pins.push(i);
  if(s.pins.length!==3)return;
  s.crown='loose';
  s.root=null;
  s.shelter=-1;
  // The crown knocks any replacement out of the central socket.
  // This keeps the catch possible even after an earlier regrowth.
  s.gilded.delete(4);
  s.row[4]='.';
  if(s.retracted===4)s.retracted=null;
  s.dropAt=s.time+Math.max(1.38,s.until+.54);
  s.sounds.push('loose');
}

export function crownFlight(s) {
  const duration=Math.min(1.34,Math.max(.01,s.dropAt-s.lastPin));
  const u=Math.max(0,Math.min(1,1-(s.dropAt-s.time)/duration));
  const arc=Math.sin(u*Math.PI);
  const side=s.pins[2]===2?-1:1;
  return {
    x:center(4)+side*31*arc,
    y:230+190*u*u-24*arc,
    angle:side*(.17+.27*arc)*(1-u),
    scale:.78-.17*u+.27*arc
  };
}

export function catchOrDodge(s) {
  if(s.crown!=='loose' || s.time<s.dropAt)return;
  if(socket(s.x)!==4){
    s.crown='missed';
    s.sounds.push('chomp');
    return;
  }
  if(!atRestInCenter(s)){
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
  s.score+=crownValue;
  splitFangs(s);
  s.sounds.push('crowned');
  const reward=crownValue+s.shattered*fangValue;
  s.notices.push({x:s.x,text:'+'+reward.toLocaleString('en-US'),color:'#ffed66',age:0});
  s.shake=6;
}

export function grade(s) {
  let rank='C';
  if(s.crown==='worn' && s.lives>0){
    rank=s.loot>=18 && s.longest===5 && s.lives===3 ? 'S+' : 'S';
  }else if(s.lives>0 && s.loot>=12) rank='A';
  else if(s.lives>0 || s.loot>=8) rank='B';
  return [rank,ranks[rank]];
}
