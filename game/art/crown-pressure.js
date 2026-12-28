import { glow, line, oval, paint, region, vertical, gleam, ink, lit } from './ink.js';
import { safeSeal } from './salt-spray.js';
import { socket } from '../reef/bite-patterns.js';

// The fangs flex away from the center only after the crab is safe.
// Leave movement and lane boundaries steady throughout the warning.
export function pressure(s) {
  if(s.crown!=='loose' || !s.braced || socket(s.x)!==4)return 0;
  const centered=Math.max(0,1-Math.abs(s.x-640)/60);
  return Math.max(0,Math.min(1,(s.dropAt-s.time)*8,s.close*1.6,centered));
}

export function royalFang(c,x,y,side,power,cracked){
  region(c,x+side*power*69,y-power*41,-side*(1+power*.17),()=>{
    const fang='M-53 0 Q-51 -27 0 -24 Q56 -30 53 18 Q48 116 -13 179 Q-32 195 -30 165 Q-26 105 -53 0Z';
    glow(c,2,104,118,'#ff135aba');
    lit(c,'#ff005e',24,()=>paint(c,fang,ink,'#ff0053',16));
    paint(c,fang,vertical(c,-14,196,'#ff427f','#fff7fd','#fff','#fff0ee','#ff245e'),ink,9);
    paint(c,fang,null,'#ff5594',5);
    paint(c,'M-50 8 Q-14 55 -26 168 L-15 134 L-9 43Z','#9364b887',null);
    paint(c,'M42 16 Q47 101 -16 168 Q28 91 25 25Z','#e285b4a8',null);
    paint(c,'M-46 4 L0 27 L48 2 L48 27 L0 50 L-44 30Z','#c00432',ink,6);
    paint(c,'M-47 8 L0 32 L48 8',null,'#ff6575',6);
    line(c,7,60,4,85,'#b90042',13);
    oval(c,1,104,7,7,'#b90042');
    if(cracked){
      const split='M-39 67 L-19 91 L-25 102 L6 125 L-6 133 L-17 169 M6 125 L6 113 L30 91 M-19 91 L-13 73';
      paint(c,split,null,'#680137',10);
      lit(c,'#ff0055',12,()=>paint(c,split,null,'#ff004e',7));
      paint(c,split,null,'#fff1c6',2.8);
    }
    gleam(c,-27,44,13);
  },0,1+power*.13);
}

export function shieldBurst(c,power,t){
  const y=488;
  c.save();
  c.globalAlpha=power;
  glow(c,640,y,227,'#2cfffbdc');
  c.fillStyle=vertical(c,301,263,'#00fcff00','#00fbffaf','#0359cf72');
  c.fillRect(519,301,242,263);
  for(const d of [-1,1]){
    const x=640+d*120;
    lit(c,'#00ffff',22,()=>line(c,x,325,x,553,'#16ffff',14));
    line(c,x,325,x,553,'#e0ffff',5);
  }
  for(const d of [-1,1]){
    region(c,640,y,d,()=>{
      for(let i=0;i<8;i++){
        region(c,145,31,.85,()=>{
          const length=54+Math.sin(i*5+t*20)*25;
          line(c,19,0,length+24,0,'#ff9420',10);
          line(c,19,0,length+24,0,'#fff5af',4);
        },-1.6+i*.26);
      }
      gleam(c,145,31,42,'#fff9cb');
    },0,1);
  }
  const dome='M509 536 Q493 381 640 346 Q787 381 771 536 Q640 579 509 536Z';
  paint(c,dome,vertical(c,350,202,'#13ffe6','#00689c','#05193f'),ink,15);
  paint(c,dome,null,'#50fff6',9);
  paint(c,'M513 480 Q519 383 640 349 Q750 376 764 457',null,'white',4);
  c.restore();
}

export function pulse(c,s){
  const age=s.time-s.smashTime;
  if(age<0 || age>.48)return;
  for(const d of [-1,1]){
    const x=640+d*(52+age*670);
    region(c,x,405,d,()=>{
      c.globalAlpha=1-age/.48;
      paint(c,'M-43 -120 Q85 0 -43 120 Q22 0 -43 -120Z','#fff492','#ff9a17',7);
      gleam(c,16,0,30);
    },0,1);
  }
}

export function shelterBadge(c,power){
  safeSeal(c,640,366,1.19*power);
}
