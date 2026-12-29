import { center, socket } from './bite-patterns.js';

// Two dodges in one hole wind up a replacement fang. It only hardens
// into stealable gold if the crab escapes its next strike.
export function windReplacementFang(s, lane) {
  if (s.crown === 'loose') return;
  if (s.shelter === lane) {
    s.shelter = -1;
    s.root = { lane, armed:false };
  } else {
    s.shelter = lane;
  }
}

export function openNextBite(s) {
  if (!s.root) return;
  const deadline = (s.level + 1) * 12;
  if (s.time + s.until + .18 >= deadline || s.crown === 'loose') {
    s.root = null;
    return;
  }
  s.root.armed = true;
  s.root.duration = s.until;
  s.sounds.push('grow');
}

export function cashInRebound(s, lane) {
  if (!s.gilded.delete(lane)) return 0;
  s.reclaims++;
  s.sounds.push('reclaim');
  return 500;
}

export function strikeReplacement(s) {
  if (!s.root?.armed) return null;
  const { lane } = s.root;
  s.root = null;
  const escaped = socket(s.x) !== lane;
  s.row[lane] = escaped ? 'G' : 'F';
  s.strikes++;
  if (escaped) {
    s.gilded.add(lane);
    s.sounds.push('gild');
  }
  return {x:center(lane), escaped};
}
