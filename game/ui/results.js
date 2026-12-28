import { ocean,bubbles } from '../art/abyss.js';
import { coin } from '../art/enamel.js';
import { glow, region, oval, vertical, gleam, paint, ink } from '../art/ink.js';
import { diadem, ruby } from '../art/regalia.js';
import { grade } from '../reef/king-karat.js';
import { crab } from '../art/crab.js';
import { label, prompt } from './lettering.js';
import { points } from './haul.js';

export function result(c,game,t){
  const {s,best}=game;
  const escaped=s.lives>0;
  const [rank,title]=grade(s);
  const royal=rank[0]==='S';
  ocean(c,escaped?'#0b697a':'#902052');
  bubbles(c,t);
  glow(c,835,389,680,'#070422fc');
  oval(c,288,566,222,39,'#24083399');
  if(royal){
    glow(c,275,293,390,'#fb9b168f');
    for(let j=0;j<24;j++)region(c,273,273,.93,()=>{
      paint(c,'M-6 -90 L-29 -345 L20 -290Z','#ffdd4430',null);
      if(j%3===0)gleam(c,2,-236,10+6*Math.sin(j+t*4));
    },j*Math.PI/12+t*.04);
  }
  crab(c,276,382,1.24,t,escaped?'grin':'hurt');
  if(royal)diadem(c,271,255,1.34,-.065);
  if(rank==='A' || royal)ruby(c,277,452,.75);
  for(let j=0;j<s.loot;j++){
    const row=Math.floor(j/7);
    const left=s.loot-7*row;
    const shift=left<7?(7-left)*32:0;
    coin(c,76+j%7*65+row*10+shift,630-row*41+Math.sin(j*2)*8,36,j*2);
  }
  const x=847;
  label(c,'GAME OVER',x,99,94,'#fff','center',15);
  label(c,escaped?'ESCAPED  /  60s':s.cause.toUpperCase()+'  /  '+Math.floor(s.time)+'s',x,182,34,escaped?'#60ffdc':'#ff8f94','center',7);
  label(c,points(s.score),x,277,115,vertical(c,218,113,'#fff6b8','#ffd62c','#ff9806'),'center',14);
  region(c,x,381,1,()=>{
    paint(c,'M-306 -35 L308 -35 L275 0 L308 35 L-306 35 L-274 0Z',
      vertical(c,-35,70,'#fff277','#ffbc26','#f58311'),ink,8);
    label(c,rank+'   '+title.toUpperCase(),0,1,40,ink);
  },-.034);
  label(c,'BEST  '+points(best),x,467,37,'#7dfff0','center',6);
  const feat=s.shattered?'CROWN CRUSH':s.dodges+' DODGES';
  label(c,s.loot+' GOLD   /   ×'+s.longest+'   /   '+feat,x,521,31,'#fff','center',6);
  prompt(c,x,617,'ENTER   RESTART',431);
}
