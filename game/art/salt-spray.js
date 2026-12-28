import { ink, paint, region, radial, oval, seed, glow, gleam, line, lit } from './ink.js';

export function safeSeal(c,x,y,k) {
  region(c,x,y,k,()=>{
    glow(c,0,0,61,'#1afcffad');
    const shield='M0 -25 L23 -15 Q25 14 0 26 Q-25 14 -23 -15Z';
    lit(c,'#00fcff',17,()=>paint(c,shield,'#04183d','#00fcff',9));
    paint(c,shield,null,'#bdffff',3);
    paint(c,'M-11 0 L-3 9 L12 -8',null,'white',6);
  });
}
export function socketLight(c,x,y,k) {
  region(c,x,y,k,()=>{
    glow(c,0,7,103,'#00e5ff94');
    oval(c,0,1,52,19,'#090937','#19d6e6',7);
    oval(c,0,5,45,14,radial(c,0,19,48,'#76ffff','#097491','#082444'));
    paint(c,'M-51 0 Q-40 26 10 19',null,'#cefffa',4);
  });
}
export function glintSpray(c,x,y,t,k=1) {
  const rng=seed(378);
  region(c,x,y,k,()=>{
    for(let i=0;i<36;i++){
      const a=rng()*6.28;
      const u=(rng()+t*.41)%1;
      const r=59+u*166;
      const scale=.5+rng()*.75;
      region(c,Math.cos(a)*r,Math.sin(a)*r+u*u*46,scale,()=>{
        c.globalAlpha=1-u*.8;
        if(i%3===0){
          paint(c,'M-7 1 L16 -6 L7 6 L-4 10Z','#ffdf78','#da6316',2);
          line(c,-4,2,11,-3,'#fffddd',3);
        }else if(i%3===1){
          paint(c,'M-13 0 Q4 -6 8 -5 Q17 1 8 6 Q3 8 -13 0Z','#3acee98a','#97ffff',1.5);
          oval(c,7,-1,3,2,'white');
        }else gleam(c,0,0,12,'#fff4b7');
      },a);
    }
  });
}
export function stretch(c,x,y,len,k){
  region(c,x,y,k,()=>{
    const p=new Path2D();
    p.moveTo(-14,0);
    p.bezierCurveTo(5,10,-5,len-10,-12,len);
    p.quadraticCurveTo(0,len+9,14,len);
    p.bezierCurveTo(4,len-12,-1,14,14,0);
    paint(c,p,'#60f2ff69','#9effffd0',2);
    oval(c,-2,9,2,8,'#ecffff');
  });
}
