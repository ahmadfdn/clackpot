import { ink, ramp, paint, radial, vertical, region, glow, oval, gleam, seed, layer, lit } from './ink.js';

const ivory='M-54 13 Q-57 -17 -27 -21 Q5 -27 40 -16 Q57 -10 54 20 Q48 92 16 147 Q1 173 -16 147 Q-48 95 -54 13Z';
const crown='M-53 13 Q-57 -15 -29 -15 L32 -15 Q57 -15 53 20 L44 103 Q41 131 19 124 Q0 115 -19 124 Q-43 132 -45 102Z';
const badge='M0 20 L9 37 L29 40 L15 55 L19 76 L0 66 L-19 76 L-15 55 L-29 40 L-9 37Z';
function polish(c,gold,crack) {
  const base=gold?crown:ivory;
  const colors=gold?['#fffc94','#ffb500','#ffed50','#ffc309','#f17604','#fff077']:
    ['#9b75cb','#feeaff','#ffffff','#e9faff','#a7c6ff','#7a71be'];
  const enamel=ramp(c.createLinearGradient(-54,0,54,5),...colors);
  const p=paint(c,base,enamel,ink,7);
  c.save();
  c.clip(p);
  c.fillStyle=vertical(c,-12,166,'#490345b3','#8c085400','#ffffff10',gold?'#df3c00bd':'#6feaff70');
  c.fillRect(-60,-25,120,200);
  const random=seed(91);
  for(let i=0;i<220;i++){
    oval(c,random()*110-55,random()*180-22,.6,random()*1.6+.3,
      i%3?'#fffcfc1c':'#67134b12',null,0,.24);
  }
  if(gold){
    paint(c,'M-65 64 L63 13 L63 29 L-60 89Z M-60 101 L63 40 L63 45 L-60 107Z','#fffee283',null);
    paint(c,'M-44 16 L-36 100 Q-35 116 -23 114 Q0 104 24 113 Q36 114 36 99 L42 25',null,'#fff480',4);
    paint(c,badge,'#cb5405','#fff692',5);
    paint(c,'M0 25 L8 41 L23 43 L0 50 L-15 69 L-12 55 L-23 43 L-7 41Z','#873106',null);
    paint(c,'M-49 19 Q0 27 50 17',null,'#8c3410',5);
    paint(c,'M-48 15 Q0 23 49 13',null,'#fff8be',4);
  } else {
    paint(c,'M-53 10 Q-38 97 -6 135 L5 169 L-70 125Z','#764b9b88',null);
    paint(c,'M54 5 Q33 95 1 160 Q42 122 65 43Z','#54438c99',null);
    paint(c,'M-29 33 Q-22 94 -2 122 Q-14 94 -15 33Z','#ffffffcf',null);
    if(crack) paint(c,'M24 -9 L3 32 L19 45 L-15 64 L-2 80 L-16 110 M-15 64 L-53 60',null,'#663a85',5);
    paint(c,'M-14 139 Q0 149 17 137 L0 168Z','#fe476c',null);
  }
  oval(c,-31,7,7,17,'#fffbd890',null,0,-.36);
  c.restore();
  paint(c,base,null,gold?'#ffe450':'#ff86b2',2.6);
}
const tiles=new Map();
export function tooth(c,type,x,y,scale=1,angle=0){
  const id=type==='A'||type==='K'?'G':type;
  const gold=id==='G';
  const size=scale>1.4?3:1;
  const key=id+size;
  if(!tiles.has(key))tiles.set(key,layer(132*size,202*size,b=>{
    b.scale(size,size);
    b.translate(66,32);
    polish(b,gold,id==='C');
  }));
  region(c,x,y,scale,()=>{
    if(gold){
      glow(c,0,62,121,'#ff9700c9');
      lit(c,'#ffac00',15,()=>paint(c,crown,null,'#ffce21',10));
    }
    c.drawImage(tiles.get(key),-66,-32,132,202);
    if(gold)gleam(c,39,22,15);
  },angle);
}
export function coin(c,x,y,r,angle=0) {
  region(c,x,y,r/40,()=>{
    oval(c,0,5,40,40,'#a1390e',ink,5);
    oval(c,0,0,40,40,vertical(c,-40,80,'#fffb97','#ff9810','#ffce22'),'#ffec6e',3);
    oval(c,0,0,31,31,radial(c,12,16,41,'#ffdb26','#eb7103'),'#c05a04',3);
    region(c,0,-36,.73,()=>paint(c,badge,'#fff780','#cb6100',3));
    gleam(c,-24,-23,12);
  },angle);
}
