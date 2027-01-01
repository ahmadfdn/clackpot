import { ink, oval, paint, region, radial, vertical, gleam, line } from './ink.js';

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
// The left pincer catches the falling blade. The other grips the
// underside of the tooth as the whole shell leans away from the socket.
export function wrench(c,t){
  const effort=Math.sin(t*4);
  for(const side of [-1,1]){
    const left=side<0;
    const x=left?-134:154+effort*4,y=left?-18:-43+effort*6;
    const axle=side*119;
    for(const [color,w] of [[ink,42],['#015583',30],['#10c6c2',22],['#84ffea',7]]){
      const h=w===7?-6:0;
      line(c,side*71,31+h,axle,23+h,color,w);
      line(c,axle,23+h,x,y+13+h,color,w);
    }
    oval(c,axle,22,20,19,'#05799b',ink,6);
    oval(c,axle,19,11,10,'#43fae9');
    region(c,x,y,side*(left?.92:1.04),()=>gauntlet(c,t,true),left?.31:.36,left?.92:1.04);
  }
}
export function arms(c,t,pose) {
  for (const side of [-1,1]){
    const pull=pose==='pull';
    region(c,0,0,side,()=>{
      const brace=pose==='brace';
      const y=pull?-74:brace?-6:10+Math.sin(t*5+side)*6;
      const x=pull?106:brace?115:127;
      const joint=pull?119:111;
      const elbow=pull?13:44;
      for(const [color,width] of [[ink,43],['#007c99',30],['#17d2c7',16]]){
        line(c,74,27,joint,elbow,color,width);
        line(c,joint,elbow,x,y+16,color,width);
      }
      oval(c,x,y+25,27,34,'#038db0',ink,7);
      region(c,x,y,brace?.78:.87,()=>gauntlet(c,t,pull),pull?-.5:brace?.2:.56);
    },0,1);
  }
}
