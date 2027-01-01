import { stage } from '../reef/bite-patterns.js';
import { atRestInCenter, crownHaul } from '../reef/king-karat.js';
import { diadem } from '../art/regalia.js';
import { region, paint, ink, vertical, lit, oval, gleam } from '../art/ink.js';
import { label, box } from './lettering.js';
import { coin } from '../art/enamel.js';

export const points=n=>n.toLocaleString('en-US');

function instruction(s){
  if(s.root?.armed)return 'NEW FANG!  DODGE FOR GOLD';
  if(s.gilded.size && s.until>1.24)return 'STEAL IT BACK!  +500';
  if(s.time<s.tipUntil && s.tip==='RECLAIM +500')return s.tip;
  if(s.time-s.smashTime<1.1)return 'CROWN CRUSH!  +'+points(crownHaul(s));
  if(s.pearl)return 'CATCH THE PEARL';
  if(s.time<s.tipUntil && s.tip)return s.tip;
  if(s.level===4){
    if(s.crown==='locked')return 'PULL RUBIES   '+s.pins.length+' / 3';
    if(s.crown==='worn')return 'CROWN STOLEN!';
    return s.crown==='missed'?'CROWN MISSED':'CROWN CRASH';
  }
  if(s.until<1.24)return 'HIDE IN A GAP';
  if(s.level===1)return 'BREAK THE CRYSTALS';
  if(s.level===2)return s.brace<0?'POWER OFF':'PULL TO CUT POWER';
  if(s.level===3)return 'BAIT THE BROOD';
  return 'STOP UNDER GOLD';
}

function heart(c,x,alive){
  region(c,x,64,1,()=>{
    const hull='M0 34 L-30 5 C-55 -27 -16 -48 0 -21 C18 -49 54 -24 31 5Z';
    if(alive){
      lit(c,'#ff1262',19,()=>paint(c,hull,'#f50054','#ff1766',9));
      paint(c,hull,vertical(c,-32,65,'#ffafeb','#ff3984','#ff004d','#ae0035'),'#fff1ff',3);
      paint(c,'M-29 -12 Q-26 -25 -15 -23',null,'#fff',6);
    }else{
      paint(c,hull,'#24183b','#8f6da1',4);
      paint(c,'M6 -30 L-8 -4 L6 0 L-6 26',null,'#0a0526',11);
      paint(c,'M6 -30 L-8 -4 L6 0 L-6 26',null,'#c399c7',4);
    }
  });
}

function speaker(c,muted){
  region(c,1223,65,1,()=>{
    oval(c,0,0,35,35,'#120e3a','#a18aca',3);
    paint(c,'M-21 -7 H-13 L-2 -17 V17 L-13 7 H-21Z','#fff',null);
    paint(c,muted?'M7 -8 L21 8 M7 8 L21 -8':'M7 -8 Q15 0 7 8 M15 -15 Q29 0 15 15',
      null,muted?'#ff6494':'white',4);
  });
}

function scoreboard(c,s,muted){
  c.fillStyle=vertical(c,0,137,'#060321','#070422','#080421e8','#07042100');
  c.fillRect(0,0,1280,137);
  lit(c,'#ffae00',10,()=>box(c,20,16,481,95,45,'#100929','#ffc535',3));
  coin(c,65,63,29);
  const score=points(s.score);
  const chain=s.streak>1;
  label(c,score,103,66,87,'#ffed76','left',4,900,chain?272:373);
  if(chain){
    lit(c,'#00f6ff',12,()=>box(c,393,33,96,61,27,'#07354b','#4effff',4));
    label(c,'×'+s.streak,440,65,46,'#91fffa');
  }
  const left=Math.ceil(60-s.time-1e-8);
  const accent=left<=10?'#ff4786':'#42f9ff';
  lit(c,accent,11,()=>box(c,517,16,385,95,42,'#08082c',accent,3));
  label(c,left+'s',611,67,left<10?91:78,left<=10?'#ffe261':'white');
  label(c,'LV '+(s.level+1)+'/5',794,41,35,'white');
  const name=stage(s).name.toUpperCase();
  label(c,name,794,76,name.length>11?20:25,'#5afff9');
  for(let i=0;i<5;i++){
    box(c,706+i*36,96,31,8,4,i<=s.level?'#44ffef':'#4e3b75');
  }
  for(let i=0;i<3;i++)heart(c,964+i*86,i<s.lives);
  speaker(c,muted);
}

function payout(c,s){
  const age=s.time-s.fractureAt;
  const shatter=age<.86 && s.crown==='loose';
  const dodge=s.notices.find(p=>p.text==='+100');
  if(shatter){
    region(c,236,163,.93,()=>{
      const banner='M-219 -32 L-163 -30 L-170 -44 L186 -33 L212 -39 L199 -12 L221 11 L189 14 L204 35 L-228 35 L-207 9 L-226 -5 L-202 -10Z';
      lit(c,'#ff126b',16,()=>paint(c,banner,'#460938','#ff3e88',4));
      label(c,'+'+points(s.fractureBonus)+' SHATTER!',-4,1,40,'#fff694','center',6);
      gleam(c,179,-32,12);
    },-.02,.85);
  }else if(dodge){
    label(c,'+100',147,153-18*dodge.age,36,'#65ffee','center',7);
  }
  return Boolean(dodge);
}

function crownCall(c,s,potential){
  if(!potential){
    const danger=s.until>0 && s.until<s.dropAt-s.time;
    label(c,danger?'DODGE THE BITE!':'DODGE THE CROWN!',640,668,47,'#fff095','center',7);
    return;
  }
  const locked=atRestInCenter(s);
  const cue=locked?'STAY STILL':Math.abs(s.x-640)<60?'LET GO!':'STOP IN CENTER';
  label(c,cue,571,667,49,'#7bffff','right',7);
  diadem(c,640,684,.32);
  label(c,'UP TO',706,668,34,'#fff5cf','left',6);
  label(c,'+'+points(potential),848,667,59,'#ffdf4d','left',7);
}

function seconds(value){
  return Math.max(.1,value).toFixed(1)+'s';
}

export function haul(c,s,muted,potential){
  scoreboard(c,s,muted);
  const dodge=payout(c,s);
  const slam=s.until<=0;
  const urgent=s.until<1.24;
  const safe=slam && dodge;
  const hue=safe||!urgent?'#37fff8':'#ff3559';
  c.fillStyle=vertical(c,601,119,'#0a072100','#09062cf2','#05031c');
  c.fillRect(0,601,1280,119);
  const airborne=s.crown==='loose';
  if(airborne && (s.braced || s.until<=0 || s.until>s.dropAt-s.time)){
    const left=Math.max(0,s.dropAt-s.time);
    box(c,411,581,458,47,22,ink,'#ffdb47',4);
    box(c,421,591,438*Math.min(1,left/.7),27,12,'#f49519');
    label(c,'CATCH IN '+seconds(left),640,607,35,'white','center',8);
  }else if(slam){
    lit(c,hue,16,()=>box(c,498,577,284,60,29,'#08052b',hue,5));
    label(c,safe?'SAFE!':'SNAP!',640,609,50,safe?'#55fff6':'#ff5175');
  }else{
    box(c,381,582,518,47,22,ink,hue,4);
    box(c,391,592,Math.max(1,498*s.until/s.period),27,12,hue);
    const count=(urgent?'BITE IN ':'NEXT BITE  ')+seconds(s.until);
    label(c,count,640,607,urgent?41:34,'white','center',8);
  }
  if(airborne)crownCall(c,s,potential);
  else label(c,instruction(s),640,669,45,'#fffade','center',6);
}
