import { ocean, bubbles } from '../art/abyss.js';
import { gums } from '../art/angler.js';
import { face, crystal } from '../art/bestiary.js';
import { ruby, pinChains, diadem } from '../art/regalia.js';
import { safeSeal, socketLight } from '../art/salt-spray.js';
import { crownFlight } from '../reef/king-karat.js';
import { ink, oval, region, line, paint, glow, vertical, layer, gleam, radial } from '../art/ink.js';
import { tooth } from '../art/enamel.js';
import { crab } from '../art/crab.js';
import { center, stage, socket, gold } from '../reef/bite-patterns.js';
import { dangerAt } from '../reef/parasite-trap.js';
import { lootFlight, braces, parasite, shellWake } from './sparks.js';
import { label, box } from '../ui/lettering.js';
import { pressure, royalFang, shieldBurst, pulse, shelterBadge } from '../art/crown-pressure.js';
import { sprout, gildedHalo, crownApproach } from '../art/regrowth.js';

const mouths=new Map();
function flex(s,i){
  return Math.abs(i-4)===2?pressure(s)*Math.sign(i-4):0;
}
function choppers(c,s,t,y){
  const tint=stage(s).tint;
  if(!mouths.has(tint))mouths.set(tint,layer(1280,271,b=>{
    gums(b,188,tint,false,s.level);
    b.fillStyle=vertical(b,0,205,'#090527','#100835e8','#190b41b0','#10083124');
    b.fillRect(0,0,1280,205);
  }));
  c.fillStyle='#090527';
  c.fillRect(0,0,1280,y-170);
  c.drawImage(mouths.get(tint),0,y-233);
  if(s.close>.06) {
    c.save();
    c.globalAlpha=s.close;
    c.fillStyle=vertical(c,92,210,'#24065900','#4512749d','#12082900');
    c.fillRect(0,92,1280,210);
    for(const side of [1,-1])region(c,640,0,side,()=>{
      for(let j=0;j<12;j++){
        region(c,104+j*45,85+(j%4)*16,.6+(j%3)*.13,()=>{
          paint(c,'M0 0 L52 14 L65 76 Q20 53 0 0Z','#b6eeff25',null);
          paint(c,'M0 0 L52 14 L65 76',null,'#ffc68e42',3);
        },-.28);
      }
    },0,1);
    c.restore();
  }
  face(c,s,y,t);
  if(s.level===4 && s.crown==='locked')pinChains(c,s,y);
  for(let i=-1;i<=9;i++){
    const type=s.row[i]||'F';
    const x=center(i);
    if(s.root?.armed && i===s.root.lane){
      sprout(c,s,x,y,t);
    } else if(type==='.'){
      const shift=flex(s,i);
      const size=1-.45*Math.abs(shift);
      if(!dangerAt(s,i))socketLight(c,x+shift*38,y-5,.88*size);
      else oval(c,x+shift*38,y-2,46*size,19,'#4d0d40','#e54a80',5);
    } else if(s.level===4 && type==='F' && Math.abs(i-4)===1){
      royalFang(c,x,y,i-4,pressure(s),s.fractureBonus>0);
    } else if(type==='C' && s.level===1){
      crystal(c,x,y);
    } else {
      const target=i===socket(s.x) && s.charge>0;
      const tug=target?s.charge*53:0;
      if(target) {
        line(c,s.x-42,466,x-31,y+90+tug,ink,10);
        line(c,s.x-42,466,x-31,y+90+tug,'#56fff3',5);
        line(c,s.x+42,466,x+31,y+90+tug,ink,10);
        line(c,s.x+42,466,x+31,y+90+tug,'#56fff3',5);
      }
      if(s.gilded.has(i))gildedHalo(c,x,y+tug,t);
      tooth(c,type,x,y+tug,1,target?.095*Math.sin(60*t):.028*Math.sin(i*3));
      if(type==='K')ruby(c,x,y+tug+56,1.03);
    }
  }
  if(s.brace>=0)braces(c,s,y+93,t);
}

function dangerLights(c,s,y,t) {
  const warn=s.until<1.24;
  const wave=.5+.5*Math.sin(t*11);
  for(let i=0;i<9;i++){
    const x=center(i);
    const hit=dangerAt(s,i);
    const hot=hit && (warn || hit==='Fang regrew');
    const shiny=gold(s.row[i]);
    const color=hot?'#ff024a':!hit?'#00ffff':shiny?'#ffcd22':'#fa3960';
    if(!hit || shiny || hot){
      c.fillStyle=vertical(c,y,555-y,color+'16',color+(hot?'91':!hit?'61':'24'),color+(hot?'d1':'71'));
      c.fillRect(x-54,y,108,555-y);
    }
    if(hot || !hit){
      for(const dir of [-1,1]){
        const edge=x+dir*53;
        line(c,edge,y+22,edge,542,color+'63',11);
        line(c,edge,y+22,edge,542,hot?'#ff346c':'#5affff',4);
      }
    }
    if(hot){
      for(let k=0;k<2;k++) {
        region(c,x,389+k*22+wave*8,.8,()=>paint(c,'M-22 -10 L0 0 L22 -10 L22 0 L0 12 L-22 0Z','#ff4763','#6d123c',3));
      }
    } else if(!hit) {
      if(s.time-s.fresh[i]<.86 || (s.close>.2 && socket(s.x)===i)) {
        line(c,x-54,y+18,x-54,538,'#5ffff5',5);
        line(c,x+54,y+18,x+54,538,'#5ffff5',5);
      }
    }
    box(c,x-53,540,106,15,5,color,ink,3);
    if(hot)line(c,x-47,547,x+47,547,'#ffb0cb',3);
    if(hot || !hit)glow(c,x,539,63,color+'6f');
  }
  if(s.sweep!==null) {
    const stretch=88+302*Math.max(0,Math.min(1,(1.24-s.until)/1.07));
    region(c,s.sweep===0?0:1280,485,s.sweep===0?1:-1,()=>{
      box(c,-77,-30,stretch+77,76,38,'#ff4166',ink,8);
      line(c,0,-8,stretch-36,-8,'#ffadb3',9);
      for(let i=0;i<3;i++){
        const cx=stretch-58-i*46;
        if(cx<30)break;
        region(c,cx,15,1,()=>paint(c,'M-14 -17 L11 0 L-14 17 L-2 17 L23 0 L-2 -17Z','#fff0ab',ink,4));
      }
    },0,1);
    if(s.until>.2)label(c,'SWEEP',s.sweep===0?192:1088,439,27,'white','center',7);
  }
}
const floors=new Map();
export function maw(c,s,t,still) {
  const y=251+144*s.close+Math.sin(t*3)*4;
  ocean(c,stage(s).tint);
  bubbles(c,t);
  if(!floors.has(s.level))floors.set(s.level,layer(1280,720,b=>{
    gums(b,617,stage(s).tint,true,s.level);
    for(let i=-1;i<10;i++){
      const x=center(i);
      box(b,x-60,547,120,79,25,vertical(b,548,79,'#fff2f3','#b3cbef','#7851a3'),ink,6);
      oval(b,x-22,566,24,5,'#ffffff');
    }
  }));
  c.drawImage(floors.get(s.level),0,0);
  dangerLights(c,s,y,t);
  choppers(c,s,t,y);
  const power=pressure(s);
  if(s.crown==='loose' && !s.braced) crownApproach(c,s,y,t);
  for(let i=0;i<9;i++){
    const focus=s.crown!=='loose' || i===4;
    if(focus && !dangerAt(s,i) && !(i===4 && power>0)){
      safeSeal(c,center(i)+flex(s,i)*38,s.close>.45?y-5:372,socket(s.x)===i?1.2:.88);
    }
  }
  for(const p of s.brood) {
    const u=Math.min(1,(1.24-s.until)/.42);
    parasite(c,p.from+(p.target-p.from)*u,t);
  }
  if(s.bug!==null)parasite(c,s.bug,t);
  if(s.crown==='loose'){
    glow(c,640,452,148,'#ffd83479');
    for(const d of [-1,1]){
      for(let j=0;j<5;j++)gleam(c,640+d*65,433-j*31,9-j,'#fff782');
    }
  }
  if(s.pearl){
    const x=s.pearl.x;
    glow(c,x,507,82,'#35faffad');
    oval(c,x,507,33,33,radial(c,x-10,495,45,'white','#ffd1fb','#669afa','#130f5d'),'#acfffe',4);
    gleam(c,x-12,491,17);
  }
  oval(c,s.x,552,76,9,'#1c103caa');
  glow(c,s.x,498,115,'#00fffe59');
  const hurt=s.invincible>.7;
  const squish=s.close*(hurt?.45:.11)*(1-power);
  if(!still && !hurt)shellWake(c,s,t);
  if(power>0)shieldBurst(c,power,t);
  pulse(c,s);
  region(c,s.x,549,1,()=>{
    const sprint=s.crown==='loose' && Math.abs(s.velocity)>600;
    const size=(sprint?.82:.75)+.29*power;
    const look=sprint?(s.velocity<0?'left':'right'):'grin';
    crab(c,0,-56-12*power,size,t,hurt?'hurt':s.charge?'pull':power?'brace':look,s.velocity);
  },0,1-squish);
  if(power>0)shelterBadge(c,power);
  if(s.crown==='loose'){
    const a=crownFlight(s);
    for(const dx of [-58,-25,32,70]){
      const reach=Math.max(0,Math.min(a.y-109,95));
      line(c,a.x+dx,a.y-54,a.x+dx+11,a.y-reach,'#fff5ad88',3);
      gleam(c,a.x+dx+11,a.y-reach,7,'#fffdbb');
    }
    diadem(c,a.x,a.y,a.scale,a.angle);
  }
  if(s.crown==='worn')diadem(c,s.x,431+squish*112,.49,.035);
  if(s.invincible>0) oval(c,s.x,494,88,65,'#ff739920','#ffccf5',4);
  lootFlight(c,s);
}
