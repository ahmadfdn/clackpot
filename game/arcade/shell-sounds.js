let audio;
let muted=false;
export function wakeSound(){
  if(!window.AudioContext) return;
  audio ??= new AudioContext();
  if(audio.state==='suspended') audio.resume().catch(()=>{});
}
export function mute(){
  muted=!muted;
  return muted;
}
const effects={
  grow:[94,390,.31,'triangle'], gild:[620,1710,.21,'sine'],
  reclaim:[830,2690,.18,'triangle'],
  brace:[135,630,.23,'sine'], shatter:[2150,107,.28,'triangle'],
  loose:[710,164,.52,'triangle'], crowned:[380,2250,.6,'sine'],
  crystal:[1320,2700,.095,'sine'],
  pluck:[520,1700,.15,'sine'], wire:[1900,280,.24,'sawtooth'],
  trap:[440,95,.18,'square'], rattle:[170,700,.17,'triangle'],
  hit:[160,32,.34,'sawtooth'], chomp:[110,24,.21,'triangle'],
  phase:[200,950,.38,'sine'], start:[270,770,.18,'triangle']
};
export function play(name) {
  if(!audio || muted) return;
  const [a,b,d,type]=effects[name];
  const t=audio.currentTime;
  const voice=audio.createOscillator();
  const gain=audio.createGain();
  voice.type=type;
  voice.frequency.setValueAtTime(a,t);
  voice.frequency.exponentialRampToValueAtTime(b,t+d);
  gain.gain.setValueAtTime(.001,t);
  gain.gain.linearRampToValueAtTime(name==='chomp'?.33:.08,t+.008);
  gain.gain.exponentialRampToValueAtTime(.001,t+d);
  voice.connect(gain).connect(audio.destination);
  voice.start();
  voice.stop(t+d);
}
