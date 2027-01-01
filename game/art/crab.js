import { ink, paint, region, radial, vertical, oval, gleam } from './ink.js';
import { arms, wrench } from './pincers.js';

function eye(c,side,t,pose) {
  region(c,side*39,-52,1,()=>{
    oval(c,0,0,34,41,radial(c,-5,-12,55,'white','#fffce0','#be9cd0'),ink,7);
    if(pose==='hurt') {
      paint(c,'M-14 -14 L14 14 M-14 14 L14 -14',null,ink,10);
    } else {
      const strain=pose==='heist';
      const glance=pose==='left'?-15:pose==='right'?6:0;
      region(c,strain?6:glance,strain||glance?-5:0,1,()=>{
        oval(c,6,-4,20,29,'#131236');
        oval(c,7,13,12,7,'#01658b');
        oval(c,0,-17,8,10,'white');
        oval(c,14,1,4,5,'#abffff');
        if(strain)gleam(c,14,-12,9,'#ffdb47');
      });
    }
    const effort=pose==='heist';
    region(c,0,effort?-39:-32,-side,()=>{
      paint(c,'M-41 -19 Q-43 -32 -24 -27 L39 -2 Q40 15 22 13 L-33 -5Z',ink,ink,3);
      paint(c,'M-34 -18 L26 -1',null,'#50466a',4);
    },effort?-side*.15:0,1);
  });
}
export function crab(c,x,y,k,t,pose='grin',velocity=0) {
  region(c,x,y,k,()=>{
    for(const side of [-1,1]) {
      for(let i=0;i<3;i++){
        const motion=Math.sin(t*(velocity?32:5)+i*2+side);
        region(c,side*(69-i*20),32+i*8,side*.94,()=>{
          paint(c,'M-15 1 Q31 -21 45 6 L59 38 Q54 45 43 39 L21 18 L-5 23Z',
            vertical(c,-7,44,'#43ffed','#009eac','#013b75'),ink,7);
          paint(c,'M22 2 L35 5 L43 22',null,'#62fffc',4);
        },motion*(velocity?.35:.07),.94);
      }
    }
    region(c,0,Math.sin(t*5)*3,1,()=>{
      const shell='M-95 2 L-105 -20 L-83 -18 Q-68 -77 0 -73 Q77 -75 85 -21 L104 -25 L97 3 Q107 24 78 45 Q15 89 -62 54 Q-101 34 -95 2Z';
      paint(c,shell,radial(c,-26,-30,127,'#c4fff5','#17fcdc','#00bcb3','#005785'),ink,10);
      paint(c,'M-80 29 Q-11 85 82 26 Q26 96 -59 53Z','#053774',null);
      paint(c,'M-76 16 Q-92 -39 -39 -51',null,'#94fff6',6);
      oval(c,0,30,50,25,vertical(c,4,56,'#ffe075','#ff7937'),ink,4);
      if(pose==='hurt') oval(c,0,24,19,20,ink);
      else if(pose==='heist') {
        paint(c,'M-37 32 Q-38 2 -8 7 L27 10 Q44 13 36 38 Q4 23 -27 37 Q-35 39 -37 32Z',
          vertical(c,8,28,'#c4dafc','white','#ffeaca'),ink,5);
        paint(c,'M-36 24 Q0 16 38 25 M-9 8 L-8 29 M14 10 L12 30',null,'#6e446b',2);
      } else {
        paint(c,'M-39 8 Q-11 22 44 0 Q27 40 0 41 Q-24 41 -39 8Z',ink,ink,5);
        paint(c,'M-29 14 Q0 24 35 8 L25 21 L14 23 L10 19 L8 25 Q-24 29 -29 14Z','white',null);
        oval(c,0,34,12,5,'#ff4a68');
      }
      for(const side of [-1,1]){
        oval(c,side*61,10,15,8,'#ff6d59',null,0,-side*.18);
        eye(c,side,t,pose);
      }
      if(pose==='heist'){
        paint(c,'M52 -87 Q84 -73 76 -32 Q69 -14 66 -13',null,'#ffdc70',5);
        paint(c,'M93 -17 Q102 23 63 43',null,'#fff599',5);
        gleam(c,57,-69,10,'#fff3a1');
      }
      if(pose==='heist')wrench(c,t);
      else arms(c,t,pose);
    },velocity*.00011);
  });
}
