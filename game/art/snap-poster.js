import { ink, line, lit, paint, oval, region, vertical, gleam, glow, seed } from './ink.js';
import { box } from '../ui/lettering.js';

// Two curved cutters bracket the missing tooth. Leave the bite line
// visible below both tips so that the opening reads at cabinet scale.
export function closingCanines(c){
  for(let i=0;i<6;i++){
    const x=604+i*127;
    box(c,x-61,604,124,127,32,vertical(c,604,121,'#fffdf6','#cabdef','#754893','#321c56'),ink,7);
    oval(c,x-18,619,25,6,'#ffffff');
  }
  const blade='M-90 15 Q-103 -23 -27 -34 Q80 -50 90 4 Q88 209 -8 355 Q-22 372 -33 350 Q-17 187 -90 15Z';
  for(const d of [-1,1]){
    region(c,936+d*240,242,d,()=>{
      glow(c,29,160,257,'#ff174898');
      lit(c,'#ff004d',26,()=>paint(c,blade,'#cf003b','#ff164b',20));
      paint(c,blade,vertical(c,-26,378,'#ff1153','#ffc1c8','#fffbff','#ede4ff','#ffb3bd'),ink,12);
      paint(c,blade,null,'#ff557a',5);
      paint(c,'M74 35 Q58 220 -18 343 Q80 193 82 11Z','#88399499',null);
      paint(c,'M-69 34 Q-12 131 -25 323 L-6 218 L-9 50Z','#a35d9c77',null);
      paint(c,'M-78 4 L-4 51 L78 5 L70 48 L-6 96 L-68 47Z','#c50842',ink,7);
      paint(c,'M-68 18 L-6 61 L66 19',null,'#ff6871',8);
      paint(c,'M-51 80 Q-2 174 -17 279 L2 160Z','#fff',null);
      line(c,7,110,3,153,'#e30041',19);
      oval(c,2,177,11,12,'#d3003c');
      gleam(c,48,56,24);
      for(let j=0;j<(d===1?1:3);j++){
        const x=85+j*14;
        line(c,x,88+j*33,x-27,206+j*41,j%2?'#ff8348':'#ff3364',6);
      }
    },d<0?.03:0,d<0?.56:1);
  }
}

export function jawImpact(c,x,y,t){
  const random=seed(3972);
  glow(c,x,y,93,'#ff6532de');
  for(let i=0;i<22;i++){
    const u=(random()+t*1.7)%1;
    const a=random()*3.05;
    const len=30+random()*93;
    const dx=Math.cos(a)*len,dy=-Math.sin(a)*len;
    const radius=.18+u;
    const sx=x+radius*dx,sy=y+radius*dy;
    const f=(1-u)*.49;
    line(c,sx,sy,sx-dx*f,sy-dy*f,'#ff692c',8*(1-u));
    line(c,sx,sy,sx-dx*f,sy-dy*f,'#fff9af',4*(1-u));
  }
  gleam(c,x,y,40+Math.sin(t*11)*7,'#fffbc2');
}
