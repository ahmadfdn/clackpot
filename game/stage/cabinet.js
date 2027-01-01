import { ocean, bubbles } from '../art/abyss.js';
import { glare } from '../art/angler.js';
import { coin, tooth } from '../art/enamel.js';
import { ink, region, vertical, glow, gleam, oval, paint, layer, lit, line } from '../art/ink.js';
import { crab } from '../art/crab.js';
import { logo } from '../ui/marquee.js';
import { label, prompt } from '../ui/lettering.js';
import { socketLight, glintSpray, safeSeal } from '../art/salt-spray.js';
import { jawImpact, closingCanines } from '../art/snap-poster.js';

let keyArt;
function backdrop(c) {
  ocean(c,'#352373');
  glow(c,960,370,490,'#00d7ff86');
  glow(c,235,292,517,'#1c095ce6');
  paint(c,'M561 0 L1279 0 L1310 201 Q1122 125 938 240 Q710 126 545 230Z',
    vertical(c,0,223,'#04182d','#084979','#301241'),ink,10);
  for(const d of [-1,1]){
    const x=935+d*134;
    glare(c,x,105,.88,-d,-d*24,true);
    region(c,x,110,-d*.94,()=>{
      lit(c,'#ff144d',16,()=>paint(c,'M-111 -77 Q-48 -91 128 15 L123 32 Q-27 -61 -111 -62Z',
        '#ff3457',ink,6));
      line(c,-72,-65,-38,-54,'#ffeb80',4);
    },0,.94);
  }
  paint(c,'M552 223 Q680 153 819 195 Q945 226 1064 192 Q1235 154 1318 211 L1313 288 Q1210 229 1093 261 Q952 284 798 262 Q613 236 541 293Z',
    vertical(c,183,90,'#ff6974','#f82b65','#870e48','#3e0d4d'),ink,10);
  paint(c,'M597 218 Q706 168 815 205 Q940 235 1072 201 Q1180 171 1260 199',
    null,'#ff999c',7);
  const light=vertical(c,243,383,'#16dcff91','#009bcb3c','#00f7ff88');
  paint(c,'M844 253 L1027 253 L1137 607 L728 607Z',light,null);
  for(const d of [-1,1]){
    const end=935+d*189;
    const x=935+d*92;
    lit(c,'#00edff',22,()=>line(c,x,249,end,603,'#00d9f9',9));
    line(c,x,249,end,603,'#caffff',3);
  }
  socketLight(c,915,232,1.76);
  closingCanines(c);
  glow(c,256,474,376,'#0a0429eb');
  logo(c,69,86,.998);
  label(c,'STEAL A TOOTH.',304,399,46,'#fff','center',10);
  label(c,'HIDE IN THE GAP.',304,451,46,'#56fff4','center',10);
  label(c,'← → MOVE    •    STOP TO STEAL',302,615,26,'#fff9da','center',6);
  label(c,'60 SECONDS   /   5 MONSTERS',304,667,26,'#62f7ff','center',6);
}

export function cabinet(c,game,t) {
  keyArt??=layer(1280,720,backdrop);
  c.drawImage(keyArt,0,0);
  bubbles(c,t);
  const bob=4*Math.sin(t*3);
  jawImpact(c,1156,602,t+1);
  oval(c,912,624,208,25,'#160d42ac');
  safeSeal(c,873,303,1.21);
  const pull=Math.sin(t*4);
  // Elastic filaments connect the freshly pulled tooth to the blue socket.
  glow(c,1075,296,193,'#ff9e029c');
  paint(c,'M919 247 Q976 288 1047 239 L1060 284 Q1003 270 933 260Z',
    '#58fffe89','#97ffff',3);
  paint(c,'M960 246 Q988 253 1035 225 M927 256 Q962 290 1024 289',null,'#fffa9d',4);
  glintSpray(c,1011,255,t,.78);
  tooth(c,'G',1103+pull*6,225+bob+pull*8,1.51,.39+pull*.04);
  gleam(c,1150,244,41+pull*5);
  region(c,878,529+bob,1.4,()=>crab(c,0,0,1,t,'heist'),-.075);
  for(const [x,y,r] of [[724,642,35],[784,653,40],[1064,649,31],[1119,638,43],[1169,655,25]]){
    coin(c,x,y+Math.sin(t+x)*3,r,t*.4+x);
  }
  region(c,698,429+bob,.77,()=>jawImpact(c,0,0,t),-.19);
  // Drops fly outwards from the brow at the tightest part of the pull.
  for(let i=0;i<3;i++){
    const u=(t*.94+i/3)%1;
    region(c,783-u*48,389-u*69,.5+.45*u,()=>{
      c.globalAlpha=1-u*u;
      paint(c,'M0 16 Q-21 -9 0 -13 Q20 -9 0 16Z','#1bb7e1','#c8ffff',3);
      oval(c,-3,-6,3,4,'white');
    },-.64);
  }
  gleam(c,1129,619,20);
  prompt(c,304,539+bob*.5,'PRESS ENTER',418,40);
}
