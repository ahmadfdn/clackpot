import { advanceJawHeist,tick } from '../reef/sixty-seconds.js';
import { crownWindow } from '../reef/crown-window.js';
import { dive } from '../reef/bite-patterns.js';
import { connect } from './steering.js';
import { play } from './shell-sounds.js';
import { render } from '../stage/theatre.js';

const canvas=document.querySelector('canvas');
const ctx=canvas.getContext('2d',{alpha:false});
const game={mode:'title',s:dive(),best:0,muted:false,clock:0,rounds:0};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const record='clackpot-king-record';
try {game.best=Number(localStorage.getItem(record))||0;} catch {}
let previous=performance.now(), bank=0;
const {direction,buffer}=connect(canvas,game,()=>{
  game.s=dive(Boolean(game.rounds++%2));
  game.mode='play';
  bank=0;
  play('start');
});
function run(now) {
  const elapsed=Math.min(.15,Math.max(0,(now-previous)/1000));
  previous=now;
  if(game.mode!=='pause') game.clock+=elapsed;
  if(game.mode==='play'){
    bank+=elapsed;
    while(bank>=tick && !game.s.over){
      advanceJawHeist(game.s,game.s.frozen>0?0:direction());
      bank-=tick;
    }
    for(const sound of game.s.sounds) play(sound);
    game.s.sounds.length=0;
    game.potential=crownWindow(game.s,...buffer());
    if(game.s.over){
      game.mode='end';
      game.best=Math.max(game.best,game.s.score);
      try {localStorage.setItem(record,game.best);} catch {}
    }
  }
  render(ctx,game,motion.matches);
  requestAnimationFrame(run);
}
requestAnimationFrame(run);
