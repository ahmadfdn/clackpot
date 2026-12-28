import { ink, paint, region, seed, oval, radial, vertical, layer } from './ink.js';
const views=new Map();
export function ocean(c,tint) {
  if(!views.has(tint))views.set(tint,layer(1280,720,b=>{
    b.fillStyle=radial(b,640,362,757,'#34126c','#190b46','#080629','#03031a');
    b.fillRect(0,0,1280,720);
    const rng=seed(733);
    for(let i=0;i<54;i++){
      region(b,650,378,1,()=>paint(b,'M0 0 L-24 -810 L41 -813Z',i%2?'#00eafe09':'#7e65fb0a',null),rng()*6.28);
    }
    for(let i=0;i<470;i++){
      const r=rng()**4*3+.4;
      oval(b,rng()*1280,rng()*720,r,r,i%2?'#38caff3e':'#f59fd242');
    }
    for(const side of [1,-1])region(b,side>0?0:1280,0,side,()=>{
      paint(b,'M-20 0 L205 0 Q6 295 131 362 Q255 446 119 526 L234 725 H-20Z',
        vertical(b,0,720,'#19052d','#301069','#711974','#3a0d5b','#1d073d'),ink,9);
      paint(b,'M167 0 Q-19 302 132 369 Q242 430 113 513',null,'#d433a7',5);
      paint(b,'M100 234 Q42 361 125 407 L33 393Z','#4b115c',null);
      for(let i=0;i<4;i++){
        region(b,140,228+i*44,1,()=>{
          paint(b,'M0 0 H76 L110 29 H310 L346 9 H427',null,i%2?'#9872ff38':tint+'42',2);
          oval(b,427,9,5,5,'#76cfff51');
        });
      }
      for(let i=0;i<48;i++)oval(b,rng()*93,120+rng()*459,rng()*10,rng()*5,'#ff9ed826');
    },0,1);
    paint(b,'M0 585 Q246 377 507 454 Q677 520 860 436 Q1042 368 1280 555 V727 H0Z',
      vertical(b,420,199,'#591270','#320951','#130937'),'#951058',5);
    paint(b,'M240 478 Q401 425 532 481 Q650 535 818 465',null,'#ef47b353',5);
  }));
  c.drawImage(views.get(tint),0,0);
}
export function bubbles(c,t){
  const rng=seed(457);
  for(let i=0;i<38;i++){
    const x=rng()*1280+Math.sin(t+i)*8;
    const y=735-(rng()*800+t*(10+rng()*22))%760;
    const r=2+rng()**3*13;
    oval(c,x,y,r,r,'#59caf511','#90fefe59',1.6);
    oval(c,x-r*.4,y-r*.5,r*.26,r*.16,'#ecffffab',null,0,-.58);
  }
}
