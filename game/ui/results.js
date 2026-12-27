import { ocean,bubbles } from '../art/abyss.js';
import { coin } from '../art/enamel.js';
import { glow, region, oval, vertical } from '../art/ink.js';
import { crab } from '../art/crab.js';
import { label, prompt } from './lettering.js';
import { points } from './haul.js';

export function result(c,game,t){
  const {s,best}=game;
  const escaped=s.lives>0;
  ocean(c,escaped?'#0b697a':'#902052');
  bubbles(c,t);
  glow(c,835,389,680,'#070422fc');
  oval(c,288,566,222,39,'#24083399');
  crab(c,276,395,1.16,t,escaped && s.loot?'prize':escaped?'grin':'hurt');
  for(let j=0;j<s.loot;j++){
    const row=Math.floor(j/7);
    coin(c,84+j%7*65+row*10,600-row*46+Math.sin(j*2)*8,36,j*2);
  }
  const x=847;
  label(c,'GAME OVER',x,137,90,'#fff','center',15);
  label(c,escaped?'ESCAPED  /  60s':s.cause.toUpperCase()+'  /  '+Math.floor(s.time)+'s',x,223,34,escaped?'#60ffdc':'#ff8f94','center',7);
  label(c,points(s.score),x,331,121,vertical(c,276,113,'#fff6b8','#ffd62c','#ff9806'),'center',14);
  label(c,'BEST  '+points(best),x,419,32,'#7dfff0','center',6);
  label(c,s.loot+' GOLD    /    '+s.dodges+' DODGES    /    ×'+s.longest+' CHAIN',x,487,25,'#fff','center',6);
  prompt(c,x,585,'ENTER   RESTART',401);
}
