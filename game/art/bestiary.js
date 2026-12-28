import { glare } from './angler.js';
import { ink, region, paint, line, oval, glow, radial, vertical, gleam, lit } from './ink.js';
import { ruby } from './regalia.js';

// Each species changes silhouette, its pupils and the warning it gives
// before the same horizontal playfield closes.
function peppermint(c,x,y,r,t) {
  region(c,x,y,r/50,()=>{
    oval(c,0,0,50,50,'#fff9e6',ink,5);
    for(let j=0;j<8;j++)region(c,0,0,1,()=>{
      paint(c,'M0 0 Q9 -31 41 -27 Q47 -22 49 -9 Q14 -20 0 0Z','#ff2870',null);
    },j*Math.PI/4);
    oval(c,-16,-25,19,7,'#ffffffbb',null,0,-.55);
  },t*.63);
}
function sugar(c,look,t,hot){
  for(let j=0;j<4;j++)peppermint(c,-133-j*54,0,31-j*3,t+j);
  paint(c,'M-126 -15 Q-22 -88 100 -7 Q81 68 -5 68 Q-82 69 -126 -15Z',
    vertical(c,-48,110,'#9f3ae7','#ff89d3','#fffbca'),ink,9);
  oval(c,look,8,43,49,'#3d104a',ink,5);
  peppermint(c,look,7,hot?32:25,t*2);
  paint(c,'M-134 -5 Q-153 -65 -74 -65 Q1 -77 114 -4 Q108 22 73 4 Q-51 -44 -134 -5Z','#ffebed',ink,7);
  for(let j=0;j<8;j++)line(c,-106+j*22,-44+j*j*.55,-99+j*22,-48+j*j*.55,
    ['#ff5c12','#ec1f97','#2bd5eb'][j%3],5);
}
function eel(c,look,t,hot,cut){
  const current=cut?'#a687fc':hot?'#ff445e':'#5bffff';
  for(let j=0;j<3;j++)region(c,-127-j*69,-10+j*6,1,()=>{
    paint(c,'M0 -28 L-90 -41 L-56 -5 L-109 -2 L-23 31 L-40 7 L13 18Z',
      vertical(c,-40,77,'white',current,'#163bcd'),ink,6);
  });
  paint(c,'M-163 -47 Q-70 -64 131 23 Q-22 113 -163 -47Z',current,ink,10);
  paint(c,'M-123 -25 Q-26 -18 105 22 Q-18 77 -123 -25Z','#070b45',null);
  glow(c,look,14,74,current+'bd');
  oval(c,look,12,34,30,ink,current,7);
  region(c,look,11,.78,()=>{
    paint(c,'M-29 3 L4 -33 L-2 -7 L28 -7 L-13 35 L-2 4Z','white',null);
  });
  paint(c,'M-139 -53 L-35 -58 L-50 -38 L71 -9',null,'#94eeff',5);
  gleam(c,-83,-53,10+Math.sin(t*7)*3);
}
function queen(c,look,t,hot){
  for(let j=0;j<4;j++){
    const x=-128-j*63, y=Math.sin(t*3+j)*11;
    region(c,x,y,1,()=>{
      paint(c,'M-35 -12 Q-41 -46 2 -51 L47 17 L-62 34Z','#235845',ink,6);
      oval(c,0,0,29,30,'#bafa43',ink,5);
      oval(c,look*.32,-1,13,23,ink);
      oval(c,look*.32-4,-11,5,5,'white');
    });
  }
  oval(c,0,0,96,64,'#27143a',ink,8);
  oval(c,look,0,60,60,radial(c,look,0,60,'white','#e1ff42','#70a811'),ink,5);
  oval(c,look,0,hot?28:16,53,'#261231');
  oval(c,look-8,-23,11,14,'white');
  paint(c,'M-124 -59 Q-38 -35 103 18 L125 -20 L123 38 Q-38 4 -124 -59Z','#56265d',ink,6);
}
function popEye(c,look,t){
  glow(c,0,0,148,'#ff1968c0');
  oval(c,-5,6,102,79,'#530936',ink,10);
  oval(c,0,2,93,74,radial(c,2,-18,105,'white','#fffeed','#ffabce'),ink,7);
  const x=16+look*.32+Math.sin(t*23)*3;
  oval(c,x,17,31,39,vertical(c,-27,84,'#ff2262','#ff9335','#ffe20a'),ink,6);
  oval(c,x,19,12,22,'#070427');
  oval(c,x-6,7,6,8,'white');
  for(const sign of [-1,1])region(c,sign*84,-3,-sign,()=>{
    paint(c,'M0 5 L14 5 L21 17 L37 12 M14 5 L20 -8',null,'#ff3d72',4);
  },0,1);
  const brow='M-131 -39 Q-89 -112 -29 -73 L-45 -91 L44 -43 L100 -54 L78 -24 Q42 -5 -25 -41 Q-69 -61 -105 -26Z';
  paint(c,brow,vertical(c,-89,68,'#fff595','#ffbb08','#fa6809'),ink,9);
  paint(c,'M-115 -48 Q-69 -96 -24 -59 L32 -33',null,'#fff59d',5);
  ruby(c,-65,-62,.65);
  lit(c,'#f91365',12,()=>{
    paint(c,'M-120 -70 L-143 -94 M-102 -84 L-111 -112 M-139 -49 L-172 -56',null,'#ff698d',8);
  });
  paint(c,'M-126 -13 Q-178 11 -158 31 Q-131 46 -126 -13Z','#48eaff',ink,5);
  oval(c,-149,17,5,9,'white');
}
function king(c,look,t,hot,stolen,shock) {
  const metal=vertical(c,-71,134,'#ffe18a','#ff941c','#8a260a','#ffc130');
  for(let j=0;j<3;j++)region(c,-161-j*62,16,1,()=>{
    paint(c,'M-33 20 L-37 -61 L39 9 L9 39Z',metal,ink,6);
    paint(c,'M-30 -42 L-6 11 L-23 16Z','#fff5a6',null);
  });
  if(shock)return popEye(c,look,t);
  glare(c,0,0,.8,1,look,hot || stolen);
  paint(c,'M-157 -59 L-79 -39 L-93 -63 L28 -10 L26 -29 L129 31 L97 48 Q1 1 -103 -12Z',
    metal,ink,6);
  paint(c,'M-143 -50 L-61 -26 L-78 -50 L44 6 L39 -15 L119 33',null,'#fff39b',4);
  ruby(c,-71,-28,.6);
  if(stolen)paint(c,'M110 -2 L76 -40 M92 -50 L122 -15',null,'#ff433b',5);
}
export function face(c,s,y,t){
  const hot=s.until<1;
  for(const side of [-1,1]){
    const shock=s.level===4 && s.time-s.fractureAt<.9;
    const x=640+side*(shock?299:277);
    const look=Math.max(-38,Math.min(38,(s.x-x)*.07))*-side;
    const eyeY=shock?Math.max(233,y-107):Math.max(145,y-106);
    region(c,x,eyeY,-side,()=>{
      if(s.level===0){
        glare(c,0,0,.69,1,look,hot);
        for(let i=0;i<4;i++)oval(c,-119-i*41,-5+i*6,14-i*2,10-i,hot?'#ff3353':'#4df3e0',ink,3);
      }
      if(s.level===1)sugar(c,look,t,hot);
      if(s.level===2)eel(c,look,t,hot,s.severed);
      if(s.level===3)queen(c,look,t,hot);
      if(s.level===4)king(c,look,t,hot,s.crown!=='locked',shock);
    },0,1);
  }
}

export function crystal(c,x,y){
  region(c,x,y,1,()=>{
    paint(c,'M-49 6 L-9 -18 L51 7 L39 90 L0 151 L-43 86Z',
      vertical(c,0,146,'#fff5ec','#ff7eea','#a927e3','#ffe9ff'),ink,6);
    paint(c,'M-49 6 L-6 30 L0 151 L-43 86Z','#ffb6ec','#fffddd',3);
    paint(c,'M-6 30 L51 7 L39 90 L0 151Z','#dd46ed','#fffddd',3);
    paint(c,'M-6 30 L22 58 L0 151Z','#8a37c3',null);
    paint(c,'M-34 3 L-4 17 L26 4',null,'#fff',6);
    gleam(c,-19,28,18);
  });
}
