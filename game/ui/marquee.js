import { paint, vertical, gleam, region, ink, lit } from '../art/ink.js';
const letters={
  C:'M92 9 L85 38 Q33 17 34 57 Q35 92 92 71 L92 101 Q1 136 1 57 Q1 -17 92 9Z',
  L:'M5 4 L40 4 L40 77 L89 77 L87 108 L5 108Z',
  A:'M-2 108 L23 4 L74 4 L98 108 L61 108 L58 90 H36 L33 108Z M40 65 H54 L47 29Z',
  K:'M5 4 L39 4 L39 43 L62 4 H101 L68 53 L101 108 L61 108 L39 65 V108 H5Z',
  P:'M6 4 L55 4 Q99 4 97 45 Q95 82 42 80 V108 H6Z M41 31 V54 Q61 55 61 42 Q61 29 41 31Z',
  O:'M49 1 Q100 0 100 56 Q100 112 49 112 Q-2 112 0 56 Q0 1 49 1Z M49 31 Q36 30 36 56 Q36 83 49 83 Q64 83 64 56 Q64 30 49 31Z',
  T:'M0 4 H99 V36 H69 V108 H31 V36 H0Z'
};
function word(c,txt,gold){
  c.transform(1,0,-.12,1,0,0);
  const full=new Path2D();
  for(let i=0;i<txt.length;i++) {
    full.addPath(new Path2D(letters[txt[i]]),new DOMMatrix().translate(i*102,0));
  }
  const tube=gold?'#ffb000':'#00eaff';
  region(c,0,9,1,()=>{
    lit(c,tube,38,()=>paint(c,full,ink,tube,25));
    lit(c,tube,13,()=>paint(c,full,null,gold?'#fff47c':'#8effff',23));
  });
  paint(c,full,ink,ink,18);
  region(c,0,9,1,()=>paint(c,full,'#812366',gold?'#ef460d':'#058cad',12));
  paint(c,full,ink,ink,10);
  const shades=gold?['#fffdd3','#ffeb28','#ffcc09','#ff9810','#ffe759']:
    ['white','#dbffff','#78fffc','#19deff','#bdffff'];
  paint(c,full,vertical(c,0,112,...shades),gold?'#fff891':'#ffffff',2.6);
  c.save();
  c.clip(full);
  paint(c,'M-15 65 L601 -6 L610 -43 L-5 -7Z','#ffffff48',null);
  c.restore();
}
export function logo(c,x,y,scale) {
  region(c,x,y,scale,()=>{
    word(c,'CLACK',false);
    region(c,65,126,1.24,()=>word(c,'POT',true));
    gleam(c,8,16,29);
    gleam(c,397,124,21);
    gleam(c,57,236,14,'#ffe533');
  },-.089);
}
