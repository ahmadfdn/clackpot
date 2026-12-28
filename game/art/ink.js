export const ink='#100d30';
export const tau=Math.PI*2;
export function lit(c,color,radius,draw){
  c.save();
  c.shadowColor=color;
  c.shadowBlur=radius;
  draw();
  c.restore();
}
export function ramp(g,...colors){
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  return g;
}
export function vertical(c,y,h,...colors){
  return ramp(c.createLinearGradient(0,y,0,y+h),...colors);
}
export function radial(c,x,y,r,...colors){
  return ramp(c.createRadialGradient(x,y,0,x,y,r),...colors);
}
export function region(c,x,y,scale,fn,angle=0,sy=scale){
  c.save();
  c.translate(x,y);
  c.rotate(angle);
  c.scale(scale,sy);
  fn();
  c.restore();
}
const cache=new Map();
export function contour(shape){
  if(typeof shape!=='string')return shape;
  if(!cache.has(shape)) cache.set(shape,new Path2D(shape));
  return cache.get(shape);
}
export function paint(c,shape,fill,stroke=ink,width=4){
  const path=contour(shape);
  c.lineJoin='round';
  c.lineCap='round';
  if(fill){c.fillStyle=fill;c.fill(path);}
  if(stroke && width){
    c.lineWidth=width;
    c.strokeStyle=stroke;
    c.stroke(path);
  }
  return path;
}
export function oval(c,x,y,rx,ry,fill,stroke=null,width=3,angle=0) {
  const p=new Path2D();
  p.ellipse(x,y,rx,ry,angle,0,tau);
  return paint(c,p,fill,stroke,width);
}
export function line(c,x,y,u,v,col,width){
  const p=new Path2D();
  p.moveTo(x,y);
  p.lineTo(u,v);
  paint(c,p,null,col,width);
}
export function gleam(c,x,y,r,fill='#fffdec',angle=0){
  region(c,x,y,r,()=>paint(c,'M0 -1 Q.07 -.09 .76 0 Q.09 .07 0 1 Q-.09 .08 -.76 0 Q-.07 -.09 0 -1Z',fill,null),angle);
}
export function glow(c,x,y,r,color){
  const light=c.createRadialGradient(x,y,0,x,y,r);
  light.addColorStop(0,color);
  light.addColorStop(1,color.slice(0,7)+'00');
  c.fillStyle=light;
  c.fillRect(x-r,y-r,r*2,r*2);
}
export function seed(value){
  let n=value;
  return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
}
export function layer(w,h,draw) {
  const art=document.createElement('canvas');
  art.width=w;
  art.height=h;
  draw(art.getContext('2d'));
  return art;
}
