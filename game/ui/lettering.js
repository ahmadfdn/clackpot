import { paint, ink, region, vertical, lit } from '../art/ink.js';
export function label(c,text,x,y,px,color='#ffffff',align='center',edge=0,weight=900,maxWidth=1280) {
  c.font=weight+' '+px+'px "Arial Black",Arial,sans-serif';
  c.textBaseline='middle';
  c.textAlign=align;
  c.lineJoin='round';
  if(edge){
    c.strokeStyle='#130e2e';
    c.lineWidth=edge;
    c.strokeText(text,x,y,maxWidth);
  }
  c.fillStyle=color;
  c.fillText(text,x,y,maxWidth);
}
export function box(c,x,y,w,h,r,col,stroke=null,width=3) {
  const p=new Path2D();
  p.roundRect(x,y,w,h,r);
  paint(c,p,col,stroke,width);
}
export function prompt(c,x,y,text,w=370,px=32){
  region(c,x,y,1,()=>{
    lit(c,'#ffaa00',26,()=>box(c,-w/2,-36,w,78,27,'#c04704','#ffb100',7));
    box(c,-w/2,-38,w,72,25,vertical(c,-36,72,'#fffba6','#ffda0d','#ffab0d'),'#fffbd0',4);
    label(c,text,0,1,px,ink);
  });
}
