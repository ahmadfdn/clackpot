import { ink, radial, vertical, region, paint, oval, seed, gleam } from './ink.js';

export function glare(c,x,y,k,side,look,angry) {
  region(c,x,y,k*side,()=>{
    oval(c,0,4,136,104,radial(c,0,3,125,'#050c25','#06062b','#1a3e6b'),ink,8);
    oval(c,0,0,110,90,vertical(c,-86,179,'#ff2958','#ff7d20','#fff56b','#ff7527'),'#070725',8);
    c.save();
    c.clip(oval(c,0,-4,102,84,radial(c,0,20,96,'#fffec2','#ffed3b',angry?'#ff225c':'#ff9420')));
    for(let i=0;i<36;i++){
      region(c,0,0,1,()=>paint(c,'M0 50 L-5 99 L5 99Z','#f0421d45',null),i*3.14/18);
    }
    region(c,look*side,2,1,()=>{
      oval(c,0,0,46,73,'#cf241e');
      oval(c,0,0,39,72,'#080725');
      oval(c,-18,-21,20,13,'white',null,0,.54);
      oval(c,16,28,7,7,'#ffce80');
    });
    c.restore();
    paint(c,'M-145 -93 Q-42 -142 155 23 Q134 54 101 38 Q5 -9 -106 -34 Q-140 -37 -145 -93Z',vertical(c,-105,145,'#4cb6bf','#126099','#152651','#090728'),ink,7);
    paint(c,'M-119 -85 Q-37 -94 96 9 Q-1 -44 -66 -50Z','#2398bd',null);
    paint(c,'M-110 -77 Q-85 -81 -55 -71',null,'#8bffff',5);
    paint(c,'M-119 28 Q-82 109 23 90',null,'#61539c',8);
    gleam(c,-76,14,8);
  },0,k);
}
const tissue=[
  ['#541349','#ed2a74','#ff5c84','#b92061','#540834'],
  ['#75157e','#ff86bd','#ffdded','#f441aa','#7c2061'],
  ['#16065b','#3439c4','#0cdaf9','#2356c4','#1b097b'],
  ['#063d41','#428841','#c1ed4c','#209875','#06492e'],
  ['#6c0c23','#e8511e','#ffbf37','#cf4025','#650d20']
];
export function gums(c,y,tint,lower=false,level=0) {
  region(c,0,y,1,()=>{
    const random=seed(248);
    paint(c,'M-10 -251 H1290 V32 Q1193 81 1043 30 Q840 -5 640 24 Q432 -13 225 38 Q86 77 -10 42Z',
      vertical(c,-188,219,'#071730',tint,'#211140','#29082e'),ink,7);
    for(let i=0;i<200;i++){
      const x=random()*1280, v=-random()*177;
      oval(c,x,v,random()*19+5,random()*8+2,i%2?'#05092a3d':'#23e9ef1c');
    }
    const ridge=new Path2D();
    ridge.moveTo(-10,40);
    for(let i=-1;i<=9;i++){
      const x=152+i*122;
      ridge.quadraticCurveTo(x,68+random()*32,x+61,34);
    }
    ridge.lineTo(1290,-56);
    ridge.quadraticCurveTo(640,-5,-10,-56);
    ridge.closePath();
    const colors=tissue[level];
    paint(c,ridge,vertical(c,-42,121,...colors),ink,8);
    for(let i=-1;i<10;i++){
      const x=152+i*122;
      region(c,x,0,1,()=>{
        paint(c,'M-57 26 Q-6 2 57 28 Q9 -4 -57 26Z','#ffffff62',null);
        paint(c,'M-52 33 Q0 20 50 35',null,colors[4],6);
        oval(c,-21,2,22,5,'#ffffff94',null,0,-.13);
        oval(c,12,0,5,4,'#ffffffad');
        for(let j=0;j<8;j++)oval(c,random()*100-50,random()*38-15,2,'#ffefee23');
      });
    }
    paint(c,'M-5 -50 Q640 -1 1285 -50',null,colors[2],6);
  },0,lower?-1:1);
}
