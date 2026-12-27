import { ocean, bubbles } from '../art/abyss.js';
import { glare, gums } from '../art/angler.js';
import { ink, oval, region, line, paint, glow, vertical, layer, gleam, radial } from '../art/ink.js';
import { tooth } from '../art/enamel.js';
import { crab } from '../art/crab.js';
import { center, stage, socket, gold } from '../reef/bite-patterns.js';
import { dangerAt } from '../reef/parasite-trap.js';
import { lootFlight, braces, parasite } from './sparks.js';
import { label, box } from '../ui/lettering.js';

const mouths=new Map();
function choppers(c,s,t,y){
  const tint=stage(s).tint;
  if(!mouths.has(tint))mouths.set(tint,layer(1280,271,b=>gums(b,188,tint)));
  c.fillStyle='#071730';
  c.fillRect(0,0,1280,y-170);
  c.drawImage(mouths.get(tint),0,y-233);
  if(s.close>.06) {
    c.save();
    c.globalAlpha=s.close;
    c.fillStyle=vertical(c,62,140,'#07173000',tint+'a4','#07173000');
    c.fillRect(0,62,1280,140);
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
  for(const side of [-1,1]){
    const x=640+side*277;
    glare(c,x,y-106,s.level===4?.85:.69,-side,(s.x-x)*.06,s.until<1 || s.level===4);
    for(let i=0;i<4;i++) oval(c,x+side*(119+i*41),y-111+i*6,14-i*2,10-i,
      s.until<1?'#ff3353':'#4df3e0',ink,3);
  }
  for(let i=-1;i<=9;i++){
    const type=s.row[i]||'F';
    const x=center(i);
    if(type==='.'){
      oval(c,x,y-2,46,19,'#4d0d40','#e54a80',5);
      oval(c,x,y-7,37,10,'#1c1032');
    } else {
      const target=i===socket(s.x) && s.charge>0;
      const tug=target?s.charge*53:0;
      if(target) {
        line(c,s.x-42,466,x-31,y+90+tug,ink,10);
        line(c,s.x-42,466,x-31,y+90+tug,'#56fff3',5);
        line(c,s.x+42,466,x+31,y+90+tug,ink,10);
        line(c,s.x+42,466,x+31,y+90+tug,'#56fff3',5);
      }
      tooth(c,type,x,y+tug,1,target?.095*Math.sin(60*t):.028*Math.sin(i*3));
    }
  }
  if(s.brace>=0)braces(c,s,y+93,t);
  if(s.level===4) {
    region(c,640,y-60,1,()=>{
      paint(c,'M-119 -60 L-54 -33 L0 -93 L54 -33 L119 -60 L86 21 Q0 4 -86 21Z',
        vertical(c,-93,123,'#fff5ba','#ffaf06','#a7350a','#ffdb53'),ink,7);
      paint(c,'M-80 8 Q0 -8 80 8',null,'#fff590',6);
      paint(c,'M0 -66 L25 -36 L0 -10 L-25 -36Z','#ff1753','#ffea6f',5);
      paint(c,'M0 -66 L6 -34 L-25 -36Z','#ffb4c7',null);
      for(const dx of [-55,55])oval(c,dx,-20,11,11,'#00f7ff','#af3e1a',4);
    });
    for(const side of [1,-1])region(c,640,y-134,side,()=>{
      for(let j=0;j<3;j++) {
        region(c,456+j*58,56,1,()=>{
          paint(c,'M-30 10 L-13 -79 L37 15 L8 33Z',vertical(c,-76,110,'#fffed0','#ff9c00','#ff2844'),ink,6);
          paint(c,'M-13 -58 L-2 4 L-19 10Z','#fff7b8',null);
        },side*.12+.35);
      }
    },0,1);
  }
}

function dangerLights(c,s,y,t) {
  const warn=s.until<1.24;
  const wave=.5+.5*Math.sin(t*11);
  for(let i=0;i<9;i++){
    const x=center(i);
    const hit=dangerAt(s,i);
    const hot=hit && warn;
    const shiny=gold(s.row[i]);
    const color=hot?'#ff264f':!hit?'#22ffe4':shiny?'#ffcd22':'#fa3960';
    if(!hit || shiny || hot){
      c.fillStyle=vertical(c,y,555-y,color+'00',color+(hot?'66':'22'),color+(hot?'af':'5e'));
      c.fillRect(x-54,y,108,555-y);
    }
    if(hot){
      for(let k=0;k<2;k++) {
        region(c,x,389+k*22+wave*8,.8,()=>paint(c,'M-22 -10 L0 0 L22 -10 L22 0 L0 12 L-22 0Z','#ff4763','#6d123c',3));
      }
    } else if(!hit && s.close<.62) {
      region(c,x,395,1,()=>{
        paint(c,'M0 -24 L22 -15 Q24 14 0 26 Q-24 14 -22 -15Z','#064962','#4afdea',4);
        paint(c,'M-10 0 L-2 9 L12 -7',null,'#acffda',5);
      });
    }
    box(c,x-53,544,106,11,5,color,ink,3);
    if(hot || !hit)glow(c,x,539,63,color+'6f');
  }
  if(s.sweep!==null) {
    const stretch=s.until>.2?88:390;
    region(c,s.sweep===0?0:1280,485,s.sweep===0?1:-1,()=>{
      box(c,-77,-30,stretch+77,76,38,'#ff4166',ink,8);
      line(c,0,-8,stretch-36,-8,'#ffadb3',9);
    },0,1);
    if(s.until>.2)label(c,'SWEEP',s.sweep===0?192:1088,439,27,'white','center',7);
  }
}
let floor;
export function maw(c,s,t,still) {
  const y=221+174*s.close+Math.sin(t*3)*4;
  ocean(c,stage(s).tint);
  bubbles(c,t);
  floor??=layer(1280,720,b=>{
    gums(b,617,'#064665',true);
    for(let i=-1;i<10;i++){
      const x=center(i);
      box(b,x-60,547,120,79,25,vertical(b,548,79,'#fff2f3','#b3cbef','#7851a3'),ink,6);
      oval(b,x-22,566,24,5,'#ffffff');
    }
  });
  c.drawImage(floor,0,0);
  dangerLights(c,s,y,t);
  choppers(c,s,t,y);
  if(s.bug!==null)parasite(c,s.bug,t);
  if(s.pearl){
    const x=s.pearl.x;
    glow(c,x,507,82,'#35faffad');
    oval(c,x,507,33,33,radial(c,x-10,495,45,'white','#ffd1fb','#669afa','#130f5d'),'#acfffe',4);
    gleam(c,x-12,491,17);
  }
  oval(c,s.x,552,76,9,'#1c103caa');
  glow(c,s.x,498,115,'#00fffe59');
  const hurt=s.invincible>.7;
  const squish=s.close*(hurt?.45:.11);
  region(c,s.x,549,1,()=>{
    crab(c,0,-49,.575,t,hurt?'hurt':s.charge?'pull':'grin',s.velocity);
  },0,1-squish);
  if(s.invincible>0) oval(c,s.x,494,88,65,'#ff739920','#ffccf5',4);
  lootFlight(c,s);
}
