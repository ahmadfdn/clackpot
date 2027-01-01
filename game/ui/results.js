import { ocean,bubbles } from '../art/abyss.js';
import { coin } from '../art/enamel.js';
import { glow, region, oval, vertical, gleam, paint, ink, lit } from '../art/ink.js';
import { diadem, ruby } from '../art/regalia.js';
import { grade, crownHaul } from '../reef/king-karat.js';
import { crab } from '../art/crab.js';
import { label, prompt, box } from './lettering.js';
import { points } from './haul.js';

function gummyShadow(c){
  c.save();
  c.globalAlpha=.32;
  paint(c,'M-22 218 Q188 35 526 167 L520 292 Q324 149 -22 331Z','#360b55','#b85dec',7);
  for(let i=0;i<5;i++)oval(c,24+116*i,295-i*26+i*i*2,40,16,'#09062a','#ff94d3',4);
  region(c,69,250,.86,()=>{
    box(c,-57,-19,114,38,14,'#ffc1b7','#34114d',5);
    box(c,-19,-19,38,38,4,'#ed778b');
    for(const side of [-1,1])for(let j=0;j<4;j++)oval(c,side*(30+j%2*11),j<2?6:-6,3,3,'#881353');
  },-.45);
  c.restore();
}

function stat(c,x,w,text,color){
  lit(c,color,10,()=>box(c,x,497,w,66,26,'#0d0729',color,4));
  label(c,text,x+w/2,532,33,color,'center',0,900,w-18);
}

export function result(c,game,t){
  const {s,best}=game;
  const escaped=s.lives>0;
  const [rank,title]=grade(s);
  const royal=rank[0]==='S';
  ocean(c,escaped?'#0b697a':'#902052');
  bubbles(c,t);
  glow(c,835,389,680,'#070422fc');
  if(s.shattered)gummyShadow(c);
  oval(c,261,594,222,39,'#24083399');
  if(royal){
    glow(c,275,293,390,'#fb9b168f');
    for(let j=0;j<24;j++)region(c,273,273,.93,()=>{
      paint(c,'M-6 -90 L-29 -345 L20 -290Z','#ffdd4430',null);
      if(j%3===0)gleam(c,2,-236,10+6*Math.sin(j+t*4));
    },j*Math.PI/12+t*.04);
  }
  crab(c,248,367,1.15,t,escaped?'grin':'hurt');
  if(royal)diadem(c,243,249,1.32,-.095);
  if(rank==='A' || royal)ruby(c,249,433,.75);
  for(let j=0;j<s.loot;j++){
    const row=Math.floor(j/7);
    const left=s.loot-7*row;
    const shift=left<7?(7-left)*30:0;
    coin(c,58+j%7*60+row*4+shift,635-row*44+Math.sin(j*2)*8,35,j*2);
  }
  const x=864;
  lit(c,'#ac37ff',20,()=>label(c,'GAME OVER',x,79,98,'#fff','center',12));
  const sub=escaped?'ESCAPED! · 60s':s.cause.toUpperCase()+' · '+Math.floor(s.time)+'s';
  label(c,sub,x,157,sub.length>19?35:42,escaped?'#60fff5':'#ff8faa','center',7);
  lit(c,'#ff921c',16,()=>label(c,points(s.score),x,266,147,
    vertical(c,198,130,'#fffddd','#ffe329','#ff9806'),'center',12));
  region(c,x,384,1,()=>{
    paint(c,'M-306 -35 L308 -35 L275 0 L308 35 L-306 35 L-274 0Z',
      vertical(c,-35,70,'#fff277','#ffbc26','#f58311'),ink,8);
    label(c,rank+'   '+title.toUpperCase(),0,1,40,ink);
  },-.034);
  label(c,'BEST  '+points(best),x,457,36,'#fff','center',6);
  stat(c,484,192,s.loot+' GOLD','#ffe157');
  stat(c,689,190,'×'+s.longest+' CHAIN','#5fffff');
  const prize=crownHaul(s);
  if(prize){
    lit(c,'#ffaa00',13,()=>box(c,892,493,359,74,25,'#321336','#ffdc44',4));
    diadem(c,940,546,.26);
    const name=s.crown==='worn'?'CROWN':'SHATTER';
    label(c,name+' +'+points(prize),1109,533,36,'#ffe564','center',5,900,258);
  }else{
    const feat=s.reclaims ? s.reclaims+(s.reclaims===1?' RECLAIM':' RECLAIMS') : s.dodges+' DODGES';
    stat(c,892,359,feat,'#ff77c4');
  }
  prompt(c,x,630,'ENTER · PLAY AGAIN',600,43);
}
