import { ink, oval, paint, region, radial, vertical, gleam, line } from './ink.js';
import { tooth } from './enamel.js';

function gauntlet(c,t,grip){
  const blue=radial(c,-28,-45,112,'#dcffff','#23ffdd','#00cbbc','#03799c','#143a73');
  paint(c,'M-24 36 C-87 23 -80 -77 -11 -97 Q13 -103 5 -79 L-11 -44 L-3 -39 L-13 -20 L10 -16 Q47 -18 43 15 Q22 61 -24 36Z',blue,ink,9);
  paint(c,'M-53 -59 Q-47 -82 -8 -92 Q-32 -79 -53 -41Z','#ffffff',null);
  paint(c,'M-65 -18 Q-58 26 -17 30 Q-57 35 -65 -18Z','#4ffffc',null);
  region(c,20,6,.95,()=>{
    paint(c,'M-6 24 Q41 21 46 -29 Q44 -55 28 -69 Q16 -78 15 -57 L11 -31 L3 -32 L-1 -14 Q-25 4 -6 24Z',blue,ink,8);
    paint(c,'M28 -58 Q50 -22 25 -4',null,'#91ffed',6);
  },grip?-.3:.15*Math.sin(t*4));
  for(let i=0;i<3;i++)oval(c,-43+i*8,-17+i*9,4,5,'#008ca5');
  gleam(c,-40,-63,10);
}
export function arms(c,t,pose) {
  for (const side of [-1,1]){
    const high=(pose==='prize'||pose==='heist')&&side===1;
    const heist=high&&pose==='heist';
    const pull=pose==='pull';
    region(c,0,0,side,()=>{
      const brace=pose==='brace';
      const y=heist?-49:high?-84:pull?-74:brace?-6:10+Math.sin(t*5+side)*6;
      const x=heist?157:high?144:pull?106:brace?115:127;
      const joint=high?139:pull?119:111;
      const elbow=high?-1:pull?13:44;
      for(const [color,width] of [[ink,43],['#007c99',30],['#17d2c7',16]]){
        line(c,74,27,joint,elbow,color,width);
        line(c,joint,elbow,x,y+16,color,width);
      }
      oval(c,x,y+25,27,34,'#038db0',ink,7);
      if(high) tooth(c,'G',x+(heist?14:29),y-(heist?158:142),heist?1.06:.98,heist?.21+.045*Math.sin(t*3):.18);
      region(c,x,y,high?1.04:brace?.78:.87,()=>gauntlet(c,t,high||pull),high?.12:pull?-.5:brace?.2:.56);
    },0,1);
  }
}
