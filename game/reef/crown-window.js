import { advanceJawHeist } from './sixty-seconds.js';
import { crownHaul } from './king-karat.js';
import { center, socket } from './bite-patterns.js';

// Price a real route through the pending bite. Moving a fraction late
// can still win the crown, but no longer crack the sides of the gap.
// Run only while a crown is airborne. No projected points enter the score.
export function crownWindow(s,forcedTicks=0,held=0){
  if(s.crown!=='loose' || s.over)return 0;
  const trial=structuredClone({...s,sparks:[],sounds:[],notices:[]});
  let moving=Math.abs(s.velocity)>600;
  while(trial.crown==='loose' && !trial.over){
    let direction=0;
    if(trial.frozen<=0){
      if(forcedTicks>0){
        direction=held;
        forcedTicks--;
      }else{
        const dx=center(4)-trial.x;
        // Keep running up to the center, then release to auto-align.
        if(socket(trial.x)!==4 || (moving && Math.abs(dx)>3)){
          direction=Math.sign(dx);
        }
      }
      moving=direction!==0;
    }
    advanceJawHeist(trial,direction);
  }
  return crownHaul(trial)-crownHaul(s);
}
