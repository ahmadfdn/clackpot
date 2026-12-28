import { ocean, bubbles } from '../art/abyss.js';
import { glare, gums } from '../art/angler.js';
import { tooth, coin } from '../art/enamel.js';
import { ink, region, vertical, glow, gleam, oval, paint, layer } from '../art/ink.js';
import { crab } from '../art/crab.js';
import { logo } from '../ui/marquee.js';
import { label, prompt } from '../ui/lettering.js';
import { socketLight, glintSpray, stretch, safeSeal } from '../art/salt-spray.js';

let keyArt;
function backdrop(c) {
  ocean(c,'#3f1b8a');
  region(c,0,0,1,()=>{
    gums(c,65,'#055081');
    for(let i=0;i<11;i++) {
      if(i===9)continue;
      tooth(c,i===4?'G':'F',26+i*124,106,1.15,(i-7)*.055);
    }
    glare(c,747,25,.94,1,39);
    glare(c,984,29,.92,-1,25);
  },-.005);
  region(c,0,58,1,()=>gums(c,623,'#00799e',true));
  for(let i=0;i<11;i++)tooth(c,'F',21+i*124,649,1.07,Math.PI+(i-6)*.083);
  c.fillStyle=vertical(c,475,245,'#100d3000','#0b0b32a1','#070a29');
  c.fillRect(0,475,1280,245);
  glow(c,334,323,601,'#070727ff');
  glow(c,288,512,480,'#070727f2');
  glow(c,931,406,392,'#ff175dcc');
  glow(c,211,163,244,'#05beff70');
  glow(c,427,271,204,'#ff6a2973');
  glow(c,1139,154,185,'#0afffbea');
  socketLight(c,1142,81,1.32);
  stretch(c,922,242,56,.8);
  stretch(c,700,216,64,.64);
  paint(c,'M703 342 Q757 278 844 307 Q764 301 703 342Z','#ff628a',null);
  paint(c,'M732 338 Q778 311 830 313 Q781 318 732 338Z','#ff937c',null);
  safeSeal(c,1144,76,1.29);
  for(let i=0;i<22;i++){
    region(c,938,407,1,()=>paint(c,'M-6 -154 L-18 -367 L11 -254Z','#ff59833b',null),i*.285);
  }
}
export function cabinet(c,game,t) {
  keyArt??=layer(1280,720,backdrop);
  c.drawImage(keyArt,0,0);
  bubbles(c,t);
  const bob=5*Math.sin(t*3);
  oval(c,934,616,292,45,'#1105299e');
  stretch(c,1098,106,93+bob,.82);
  stretch(c,1182,107,110+bob,.74);
  glow(c,1140,248,185,'#ffad00d2');
  glintSpray(c,1141,235,t);
  region(c,918,494+bob,1,()=>crab(c,0,0,1.51,t,'heist'),-.08);
  for(const [x,y,r] of [[660,582,28],[718,618,36],[792,586,22],[1214,533,32],[1159,588,43],[1074,620,23],[638,307,19],[1246,425,22]]){
    coin(c,x,y+Math.sin(t+x)*4,r,t*.4+x);
  }
  for(const [x,y,r] of [[1049,217,29],[1226,179,33],[980,298,12],[684,365,22],[586,430,10],[881,586,16]]){
    gleam(c,x,y,r*(1+.3*Math.sin(t*4+x)),'#fffbc0',.14);
  }
  logo(c,87,84,1.055);
  label(c,'STEAL A TOOTH.',341,421,43,'white','center',9);
  label(c,'HIDE IN THE GAP.',341,468,43,'#54fff4','center',9);
  prompt(c,341,553+bob*.5,'PRESS ENTER',382);
  label(c,'← → MOVE    •    STOP TO STEAL',340,628,27,'#fff8da','center',6);
  label(c,'5 MONSTERS   /   60 SEC   /   M '+(game.muted?'UNMUTE':'MUTE'),340,672,23,'#79fff7','center',5);
}
