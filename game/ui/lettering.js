import { paint, ink, region, vertical } from '../art/ink.js';
export function label(c,text,x,y,px,color='#ffffff',align='center',edge=0,weight=900) {
  c.font=weight+' '+px+'px "Arial Black",Arial,sans-serif';
  c.textBaseline='middle';
  c.textAlign=align;
  c.lineJoin='round';
  if(edge){
    c.strokeStyle='#130e2e';
    c.lineWidth=edge;
    c.strokeText(text,x,y);
  }
  c.fillStyle=color;
  c.fillText(text,x,y);
}
export function box(c,x,y,w,h,r,col,stroke=null,width=3) {
  const p=new Path2D();
  p.roundRect(x,y,w,h,r);
  paint(c,p,col,stroke,width);
}
export function prompt(c,x,y,text,w=370){
  region(c,x,y,1,()=>{
    box(c,-w/2,-32,w,77,25,'#ba310f',ink,9);
    box(c,-w/2,-35,w,68,24,vertical(c,-36,68,'#fff881','#ffcb15','#ffa307'),'#fff498',4);
    label(c,text,0,2,32,ink);
  });
}
