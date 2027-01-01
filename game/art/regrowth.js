import { paint, region, line, glow, lit, oval, gleam, ink, vertical } from './ink.js';
import { tooth } from './enamel.js';
import { center } from '../reef/bite-patterns.js';

export function sprout(c,s,x,y,t){
  const u=Math.min(1,1-s.until/s.root.duration);
  const h=.3+u*.7;
  const k=.82+.16*u;
  glow(c,x,y+66,129,'#ff0e58cf');
  region(c,x,y,k,()=>{
    tooth(c,'F',0,0,1);
    const stripe='M-45 4 L0 29 L46 4 L40 36 L0 70 L-39 36Z';
    lit(c,'#ff002e',16,()=>paint(c,stripe,'#e8073b',ink,5));
    line(c,-30,25,0,47,'#ffda35',7);
    line(c,0,47,30,25,'#ffda35',7);
  },.048*Math.sin(t*20),h);
  for(const d of [-1,1]){
    line(c,x+d*50,y+27,x+d*50,535,'#ff1742',6);
    line(c,x+d*52,y+27,x+d*52,535,'#ffafb4',2);
  }
  const tip=y+140*h;
  if(tip<400){
    region(c,x,tip+31,1,()=>{
      paint(c,'M-31 -9 L0 9 L31 -9 L0 25Z','#ffe440',ink,4);
    });
  }
}

export function gildedHalo(c,x,y,t){
  glow(c,x,y+45,112,'#ffad00db');
  const shine=vertical(c,y,138,'#fff9ab','#fe9302','#fff648');
  for(const d of [-1,1]){
    oval(c,x+48*d,y+48,8,36,shine,ink,3,-d*.18);
    gleam(c,x+46*d,y+23+18*Math.cos(t*6),15,'#fffacd');
  }
}

export function crownApproach(c,s,y,t){
  const x=center(4);
  const distance=Math.abs(s.x-x);
  const bottom=538;
  const top=y+18;
  glow(c,x,434,163,'#14ffff8a');
  for(const d of [-1,1]){
    const wall=x+d*55;
    lit(c,'#00ffef',13,()=>line(c,wall,top,wall,bottom,'#00ffeb',10));
    line(c,wall,top,wall,bottom,'#ddffff',4);
  }
  // Keep the target visible on the lower jaw even as the running claw
  // crosses the opening. The jaws of the reticle meet on release.
  const spread=Math.min(38,distance*.22);
  for(const d of [-1,1]){
    region(c,x+d*(20+spread),555,d,()=>{
      paint(c,'M17 -13 L4 0 L17 13 L-1 13 L-15 0 L-1 -13Z','#ffde37',ink,4);
    },0,1);
  }
  gleam(c,x,555,16,'#fffed5');
  if(distance>148){
    const d=Math.sign(s.x-x);
    region(c,x-23*d+Math.sin(t*7)*4,470,d,()=>{
      paint(c,'M29 -33 L-7 0 L29 33 L2 33 L-34 0 L2 -33Z','#fff271',ink,7);
    },0,1);
  }
}
