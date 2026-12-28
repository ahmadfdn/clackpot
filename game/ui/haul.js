import { stage } from '../reef/bite-patterns.js';
import { region, paint, ink, vertical } from '../art/ink.js';
import { label, box } from './lettering.js';
import { coin } from '../art/enamel.js';

export const points=n=>n.toLocaleString('en-US');
function instruction(s){
  if(s.crown==='loose')return s.braced && Math.abs(s.x-640)<16?'HOLD STILL TO SMASH!':'STOP IN THE CENTER!';
  if(s.time-s.smashTime<1.1)return 'CROWN CRUSH!';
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
export function haul(c,s,muted){
  c.fillStyle=vertical(c,0,127,'#050421','#070525','#070525ef','#09082c00');
  c.fillRect(0,0,1280,127);
  coin(c,56,58,30);
  label(c,points(s.score).padStart(3,'0'),102,58,62,'#ffeb5e','left',7);
  const dodge=s.notices.find(p=>p.text==='+100');
  if(dodge)label(c,'+100',178,128-28*dodge.age,33,'#65ffee','center',7);
  if(s.streak>1)label(c,'×'+s.streak,352,56,38,'#68fffc','left',6);
  label(c,'LEVEL '+(s.level+1)+'/5',658,38,46,'white','center',7);
  label(c,stage(s).name.toUpperCase(),658,83,31,'#60fff2','center',6);
  for(let i=0;i<3;i++)region(c,934+53*i,57,.96,()=>{
    paint(c,'M0 24 L-20 3 C-39 -20 -8 -32 0 -14 C9 -32 40 -19 20 3Z',i<s.lives?'#ff345e':'#33223d',i<s.lives?'#ff9aa5':'#665570',3);
  });
  const left=Math.ceil(60-s.time-1e-8);
  label(c,left+'s',1250,57,62,left<11?'#ffdf52':'white','right',7);
  const urgent=s.until<1.24;
  const color=urgent?'#ff4268':'#55ffe9';
  c.fillStyle=vertical(c,599,117,'#100b2c00','#0d0b29','#0b0829');
  c.fillRect(0,599,1280,121);
  const slam=s.until<=0;
  box(c,394,575,492,51,20,ink,'#37254a',3);
  if(!slam)box(c,405,588,Math.max(1,470*s.until/s.period),25,11,color);
  const call=slam?(dodge?'SAFE!':'SNAP!'):urgent?'BITE!':'NEXT BITE';
  label(c,call,640,602,slam?39:34,slam && dodge?'#50ffed':'white','center',7);
  label(c,instruction(s),640,671,40,s.crown==='loose'?'#ffe74c':'#fffada','center',6);
  label(c,'← →  MOVE',31,672,29,'#95edf7','left');
  label(c,'P PAUSE   M '+(muted?'SOUND':'MUTE'),1250,672,23,'#95edf7','right');
}
