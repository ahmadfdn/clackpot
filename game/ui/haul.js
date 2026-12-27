import { stage } from '../reef/bite-patterns.js';
import { region, paint, ink, vertical } from '../art/ink.js';
import { label, box } from './lettering.js';
import { coin } from '../art/enamel.js';

export const points=n=>n.toLocaleString('en-US');
const tips=['STOP UNDER GOLD TO STEAL   /   HIDE IN GAPS','WATCH THE TONGUE   /   CRACKED FANGS BREAK',
  'STEAL THE WIRED GOLD TO CUT THE POWER','LURE A PARASITE UNDER A FANG','LAST JAW   /   WATCH BOTH FLANKS'];
export function haul(c,s,muted){
  c.fillStyle=vertical(c,0,115,'#050421','#080827ef','#09082c00');
  c.fillRect(0,0,1280,115);
  coin(c,56,46,26);
  label(c,points(s.score).padStart(3,'0'),99,49,52,'#ffea5f','left',7);
  if(s.streak>1)label(c,'×'+s.streak,310,48,36,'#68fffc','left',6);
  label(c,'LV '+(s.level+1)+'  '+stage(s).name.toUpperCase(),640,42,38,'#fff','center',7);
  for(let i=0;i<5;i++)box(c,481+i*65,73,58,6,3,i<=s.level?'#50ffe5':'#635179');
  for(let i=0;i<3;i++)region(c,951+45*i,48,.83,()=>{
    paint(c,'M0 24 L-20 3 C-39 -20 -8 -32 0 -14 C9 -32 40 -19 20 3Z',i<s.lives?'#ff345e':'#33223d',i<s.lives?'#ff9aa5':'#665570',3);
  });
  label(c,Math.ceil(60-s.time)+'s',1242,49,52,'white','right',7);
  const urgent=s.until<1.24;
  const color=urgent?'#ff4268':'#55ffe9';
  c.fillStyle=vertical(c,599,117,'#100b2c00','#0d0b29','#0b0829');
  c.fillRect(0,599,1280,121);
  box(c,383,580,514,46,19,ink,'#37254a',3);
  box(c,398,593,Math.max(1,484*Math.max(0,s.until)/s.period),20,10,color);
  label(c,s.until<0?'SNAP!':urgent?'BITE!':'NEXT BITE',640,604,28,'white','center',7);
  const tip=s.pearl?'CATCH THE PEARL   /   +1 LIFE OR 750':s.time<s.tipUntil && s.tip?s.tip:tips[s.level];
  label(c,tip,640,669,23,'#fffada','center',4);
  label(c,'←  →   MOVE',38,669,21,'#95edf7','left');
  label(c,'P   PAUSE     M   '+(muted?'SOUND':'MUTE'),1242,669,18,'#95edf7','right');
}
