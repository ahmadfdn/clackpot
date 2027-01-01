import { maw } from './maw.js';
import { cabinet } from './cabinet.js';
import { haul } from '../ui/haul.js';
import { result } from '../ui/results.js';
import { label,prompt } from '../ui/lettering.js';

export function render(c,game,still) {
  const {s,mode}=game;
  const t=still?0:game.clock;
  if(mode==='title') return cabinet(c,game,t);
  if(mode==='end') return result(c,game,t);
  c.save();
  if(!still && s.shake) {
    c.translate(Math.sin(t*143)*s.shake*.5,Math.cos(t*95)*s.shake*.5);
    c.translate(-6,-4);
    c.scale(1.01,1.012);
  }
  maw(c,s,t,still);
  c.restore();
  if(mode==='play') return haul(c,s,game.muted,game.potential);
  c.fillStyle='#070728dc';
  c.fillRect(0,0,1280,720);
  label(c,'PAUSED',640,258,98);
  prompt(c,640,389,'ENTER   RESUME');
  label(c,'R   RESTART',640,491,25,'#8cfff4');
  label(c,'M   '+(game.muted?'SOUND ON':'MUTE'),640,538,25,'#8cfff4');
}
