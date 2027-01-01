import { wakeSound, mute } from './shell-sounds.js';

export function connect(canvas,game,begin) {
  const down=new Set();
  let tap=0, minimum=0;
  function steer(code) {
    down.add(code);
    tap=code==='ArrowRight'?1:-1;
    minimum=12;
  }
  function pause() {
    down.clear();
    minimum=0;
    if(game.mode==='play') game.mode='pause';
  }
  function confirm(){
    if(game.mode==='pause') game.mode='play';
    else if(game.mode!=='play') {
      down.clear();
      minimum=0;
      begin();
    }
  }
  window.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Enter','Space','KeyP','KeyM','Escape','KeyR'].includes(e.code))return;
    e.preventDefault();
    if(e.repeat) return;
    wakeSound();
    if(e.code==='KeyM') game.muted=mute();
    else if(e.code==='KeyP'||e.code==='Escape') game.mode==='pause'?confirm():pause();
    else if(e.code==='KeyR' && game.mode!=='title') {
      down.clear();
      minimum=0;
      begin();
    }
    else if(e.code==='Space'||e.code==='Enter') confirm();
    else if(game.mode==='play') steer(e.code);
  });
  window.addEventListener('keyup',e=>down.delete(e.code));
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  canvas.addEventListener('pointerdown',e=>{
    wakeSound();
    const box=canvas.getBoundingClientRect();
    const x=(e.clientX-box.left)*1280/box.width;
    const y=(e.clientY-box.top)*720/box.height;
    if(game.mode==='play' && Math.hypot(x-1223,y-65)<43){
      game.muted=mute();
      return;
    }
    if(game.mode!=='play') return confirm();
    canvas.setPointerCapture(e.pointerId);
    steer(e.clientX-box.left<box.width/2?'ArrowLeft':'ArrowRight');
  });
  canvas.onlostpointercapture=()=>down.clear();
  function direction(){
    if(minimum>0){minimum--;return tap;}
    return Number(down.has('ArrowRight'))-Number(down.has('ArrowLeft'));
  }
  return {direction,buffer:()=>[minimum,tap]};
}
