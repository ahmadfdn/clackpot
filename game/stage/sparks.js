import { ink, region, oval, paint, gleam, glow, line } from '../art/ink.js';
import { tooth } from '../art/enamel.js';
import { label } from '../ui/lettering.js';
import { center } from '../reef/bite-patterns.js';

// Foaming wake points away from travel. Keep the strip below the teeth
// and out of the hazard forecast when the player changes lanes.
export function shellWake(c,s,t) {
  if(Math.abs(s.velocity)<600 || s.close>.3)return;
  const dir=-Math.sign(s.velocity);
  const sprint=s.crown==='loose' && (s.x-640)*dir>0;
  region(c,s.x,503,dir,()=>{
    const len=sprint?1:.56;
    region(c,69,0,len,()=>{
      glow(c,35,0,93,'#42fffda8');
      paint(c,'M-35 -48 Q54 -23 232 -29 L121 -8 L255 0 Q152 12 95 12 L187 25 Q94 38 -24 29Z',
        '#03a0cdbf',null);
      for(let i=0;i<5;i++){
        const u=(t*4+i*.38)%1;
        const x=75+u*186;
        const y=-32+i*15;
        line(c,x*.23,y+6,x,y,'#1163ab',10);
        line(c,x*.23,y+3,x,y,i===2?'#fff7ad':'#66ffff',6);
        line(c,x*.37,y+2,x*.95,y,'#ffffff',2);
      }
      for(let j=0;j<11;j++){
        const f=(t*2.1+j*.123)%1;
        const x=36+f*201;
        const y=35-f*f*(38+(j%3)*35);
        oval(c,x,y,10-f*6,9-f*6,'#22dffc99','#b9ffff',2);
      }
    },0,sprint?1:.72);
  },0,1);
}

export function lootFlight(c,s){
  for(const p of s.sparks){
    c.save();
    c.globalAlpha=Math.min(1,(p.duration-p.age)*6);
    if(p.tooth) tooth(c,'G',p.x,p.y,.75-p.age*.61,p.age*8);
    else if(p.shard){
      region(c,p.x,p.y,1-p.age*.7,()=>{
        paint(c,'M-12 -17 L16 -6 L-5 19Z','#adeaff','#371e69',4);
        paint(c,'M-12 -17 L16 -6 L-3 0Z','white',null);
      },p.age*p.vx*.05);
    } else if(p.color==='#ffb764') {
      line(c,p.x,p.y,p.x-p.vx*.046,p.y-p.vy*.046,'#ff952d',6);
      line(c,p.x,p.y,p.x-p.vx*.046,p.y-p.vy*.046,'#fff0b0',2);
    } else gleam(c,p.x,p.y,10-p.age*7,p.color,p.age*5);
    c.restore();
  }
  for(const p of s.notices){
    if(p.text==='+100')continue;
    const x=Math.max(174,Math.min(1106,p.x));
    label(c,p.text,x,405-p.age*106,34,p.color,'center',8);
  }
}
export function braces(c,s,y,t){
  const x=center(s.brace);
  for(const d of [-1,1]){
    const end=x+d*122;
    const bolt=new Path2D();
    bolt.moveTo(x,y);
    for(let i=1;i<=9;i++)bolt.lineTo(x+d*122*i/9,y+Math.sin(t*23+i*4)*11);
    paint(c,bolt,null,'#4024a2',14);
    paint(c,bolt,null,'#48edff',7);
    paint(c,bolt,null,'white',3);
    oval(c,end,y,15,15,'#532e8a',ink,4);
    glow(c,end,y,33,'#76fffaeb');
    gleam(c,end,y,14);
    if(s.row[s.brace+d]==='.'){
      const arc=new Path2D();
      arc.moveTo(end,y);
      for(let i=1;i<=8;i++){
        const x=end+Math.sin(t*13+i*3)*22;
        const v=y+(537-y)*i/8;
        arc.lineTo(x,v);
        if(i%3===1){
          line(c,x,v,x+d*23,v+18,'#49edff',4);
          gleam(c,x,v,14);
        }
      }
      paint(c,arc,null,'#263cd4',15);
      paint(c,arc,null,'#16eeff',9);
      paint(c,arc,null,'#eeffff',4);
    }
  }
}
export function parasite(c,i,t) {
  region(c,center(i),496+Math.sin(t*12)*7,1,()=>{
    for(let j=0;j<9;j++)region(c,0,0,1,()=>paint(c,'M-9 26 L0 53 L10 25Z','#d5ff27',ink,4),j*.7);
    oval(c,0,0,38,35,'#90d916',ink,6);
    oval(c,0,-5,24,24,'#fff',ink,5);
    oval(c,2,-4,14,15,ink);
    oval(c,-4,-9,5,5,'#fff');
  });
}
