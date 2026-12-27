import { ocean, bubbles } from '../art/abyss.js';
import { glare, gums } from '../art/angler.js';
import { tooth, coin } from '../art/enamel.js';
import { ink, region, vertical, glow, gleam, oval, paint, layer } from '../art/ink.js';
import { crab } from '../art/crab.js';
import { logo } from '../ui/marquee.js';
import { label, prompt } from '../ui/lettering.js';

let keyArt;
function backdrop(c) {
  ocean(c,'#3f1b8a');
  region(c,0,0,1,()=>{
    gums(c,65,'#055081');
    for(let i=0;i<11;i++) {
      if(i===9)continue;
      tooth(c,i===4?'G':'F',26+i*124,106,1.15,(i-7)*.055);
    }
    glare(c,769,26,.96,1,33);
    glare(c,1084,31,1.03,-1,-28);
  },-.005);
  region(c,0,58,1,()=>gums(c,623,'#00799e',true));
  for(let i=0;i<11;i++)tooth(c,'F',21+i*124,649,1.07,Math.PI+(i-6)*.083);
  c.fillStyle=vertical(c,475,245,'#100d3000','#0b0b32a1','#070a29');
  c.fillRect(0,475,1280,245);
  glow(c,334,323,601,'#070727ff');
  glow(c,288,512,480,'#070727f2');
  glow(c,955,409,373,'#fd19647a');
  for(let i=0;i<22;i++){
    region(c,938,407,1,()=>paint(c,'M-6 -154 L-18 -367 L11 -254Z','#ff59833b',null),i*.285);
  }
}
export function cabinet(c,game,t) {
  keyArt??=layer(1280,720,backdrop);
  c.drawImage(keyArt,0,0);
  bubbles(c,t);
  const bob=5*Math.sin(t*3);
  oval(c,941,588,284,41,'#1105299e');
  glow(c,1140,232,144,'#ffab00ab');
  region(c,943,466+bob,1,()=>crab(c,0,0,1.49,t,'prize'),-.06);
  for(const [x,y,r] of [[660,582,28],[718,618,36],[792,586,22],[1214,533,32],[1159,588,43],[1074,620,23],[638,307,19],[1246,425,22]]){
    coin(c,x,y+Math.sin(t+x)*4,r,t*.4+x);
  }
  for(const [x,y,r] of [[1049,217,29],[1226,179,33],[980,298,12],[684,365,22],[586,430,10],[881,586,16]]){
    gleam(c,x,y,r*(1+.3*Math.sin(t*4+x)),'#fffbc0',.14);
  }
  logo(c,83,126,1.09);
  label(c,'STEAL THE GOLD. SURVIVE THE BITE.',347,451,25,'#fff8d7','center',8);
  prompt(c,347,535+bob*.5,'PRESS ENTER');
  label(c,'←  →   MOVE     •     STOP UNDER GOLD TO STEAL',346,622,19,'#7cfff6','center',6);
  label(c,'60 SECOND HEIST     /     M  '+(game.muted?'UNMUTE':'MUTE'),347,661,17,'#fff6e8','center',5);
}
