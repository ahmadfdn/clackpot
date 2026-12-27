import { ink, region, ramp, vertical, radial, paint, oval, gleam, glow } from './ink.js';

export function ruby(c,x,y,k) {
  region(c,x,y,k,()=>{
    paint(c,'M0 -30 L25 0 L0 31 L-25 0Z','#a80843',ink,7);
    paint(c,'M0 -30 L25 0 L0 31 L-25 0Z','#ff1551','#fff59a',4);
    paint(c,'M0 -26 L5 0 L-21 0Z','#ffc2bf',null);
    paint(c,'M5 0 L21 0 L0 26Z','#aa0750',null);
    gleam(c,-7,-10,8);
  });
}

export function diadem(c,x,y,scale,angle=0) {
  region(c,x,y,scale,()=>{
    glow(c,0,-50,158,'#ffb81065');
    const metal=ramp(c.createLinearGradient(-120,0,120,12),
      '#ed6904','#ffdc0d','#fff899','#ffaf00','#ff7c06','#ffe85b','#fff388');
    const band='M-134 -84 L-68 -40 L-55 -88 L-30 -54 L0 -120 L34 -54 L63 -89 L73 -37 L134 -84 L98 15 Q0 -5 -98 15Z';
    paint(c,band,metal,ink,12);
    paint(c,band,null,'#fff287',4);
    paint(c,'M-114 -56 L-60 -23 L-87 -12Z M-47 -63 L-27 -30 L-51 -26Z M40 -28 L60 -67 L57 -29Z M84 -19 L114 -57 L101 -10Z','#b45211',null);
    paint(c,'M0 -110 L0 -66 L-28 -49Z','#fffec1',null);
    paint(c,'M-104 0 Q0 -22 104 0',null,'#8e3106',13);
    paint(c,'M-101 -3 Q0 -25 101 -3',null,'#fff698',6);
    for(const d of [-1,1]){
      oval(c,d*66,-24,12,12,'#22fff4','#b26115',5);
      oval(c,d*135,-82,13,13,radial(c,d*135-5,-88,19,'white','#ffe34a','#c44500'),ink,5);
      gleam(c,d*137,-87,15);
    }
    ruby(c,0,-42,1.16);
    gleam(c,-2,-118,19);
  },angle);
}

export function pinChains(c,s,y) {
  for(let j=0;j<3;j++) {
    if(s.pins.includes(2+j*2))continue;
    for(let n=0;n<=8;n++) {
      const u=n/8;
      const x=640+(j-1)*(83+161*u);
      const v=y-54+67*u+14*Math.sin(u*Math.PI);
      oval(c,x,v,12,n%2?4:9,'#7e3215',ink,6);
      oval(c,x,v,12,n%2?4:9,null,'#ffda24',4);
    }
  }
  const sign=s.pins[0]===6?-1:1;
  diadem(c,640,y-56,.78,sign*s.pins.length*.091);
}
