'use strict';
// Scoring, editions and the single active clock. Time is suspended while a sheet is open.
const $=id=>document.getElementById(id),book=document.querySelector('dialog');
const pages=[...document.querySelectorAll('figure')],canvases=pages.map(el=>el.querySelector('canvas'));
const vault='misprint.editions.v1',serial=i=>String(i+1).padStart(2,'0');
const record={scores:plates.map(()=>0),runs:plates.map(()=>0),mint:plates.map(()=>false),audio:true};
let storage=true;
try{
 const old=JSON.parse(localStorage.getItem(vault)||'{}');
 plates.forEach((_,i)=>{
  for(const key of ['scores','runs']){let n=old?.[key]?.[i];if(Number.isSafeInteger(n)&&n>=0&&n<=1000000)record[key][i]=n}
  record.mint[i]=old?.mint?.[i]===true&&record.scores[i]>0;
 });record.audio=old?.audio!==false;
}catch{storage=false}
function keep(){try{localStorage.setItem(vault,JSON.stringify(record));storage=true}catch{storage=false}}
function unlocked(i){return i===0||record.scores[i-1]>0}
function selection(index,run){
 const plate=plates[index],ids=plate.blocks.map((_,i)=>i),rand=grainSeed((index+1)*45841+793*run);
 if(run)for(let i=ids.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 return ids.slice(0,plate.count);
}
const secondsLeft=ms=>Math.ceil(ms/1000);
function countdown(ms){const sec=secondsLeft(ms);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
let round,art,point=null,magnified=false,ctx=null;
function ding(notes){
 if(!record.audio)return;
 try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  notes.forEach((freq,k)=>{const o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+.085*k;
   o.type=k?'sine':'triangle';o.frequency.value=freq;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.045,t+.014);a.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+.42)})
 }catch{}
}
function tell(s){$('feedback').textContent=s}
function openPlate(i,proof=record.runs[i],study=false){
 if(!plates[i]||!unlocked(i))return;
 book.close();point=null;toggleLoupe(false);const plate=plates[i];
 round={i,plate,proof,study,errors:new Set(selection(i,proof)),found:[],time:1000*plate.seconds,cool:0,clue:null,hints:2,streak:0,points:0,misses:0,ended:false};
 art=edition(i);art(canvases[0],new Set());art(canvases[1],round.errors);
 $('title').textContent=plate.name;$('volume').textContent=`${serial(i)} / 08  ·  ${plate.folio.toUpperCase()}`;
 tell('Spot a difference on either page to restore the proof.');round.last=performance.now();display();
}
function refreshClock(){
 $('time').textContent=round.study?'∞':countdown(round.time);
 $('sand').style.transform=`scaleX(${round.study?1:round.time/(1000*round.plate.seconds)})`;
 document.body.classList.toggle('urgent',!round.study&&round.time<=16000);
}
function display(){
 const r=round;$('score').textContent=r.points.toLocaleString('en')+' pts';$('left').textContent=r.errors.size;
 $('notches').innerHTML=Array.from({length:r.plate.count},(_,i)=>`<i class="${i<r.found.length?'done':''}"></i>`).join('');
 $('hint').disabled=!r.hints||!!r.clue;$('hint').querySelector('b').textContent=r.hints;
 $('collected').textContent=record.scores.filter(Boolean).length+'/8';$('audio').setAttribute('aria-pressed',String(record.audio));refreshClock();overlay();
}
function tick(){
 const r=round;if(!r||book.open||r.ended)return;
 const now=performance.now(),dt=now-r.last;r.last=now;
 if(!r.study)r.time=Math.max(0,r.time-dt);
 if(r.time<=0){finish(false);return}
 if(r.clue&&(r.clue.ms-=dt)<=0){r.clue=null;display();tell('Look along the outlines, too.')}
 r.cool=Math.max(0,r.cool-dt);refreshClock();
}
function hint(){
 tick();const r=round;if(book.open||r.ended||!r.hints||r.clue)return;
 const id=[...r.errors].sort((a,b)=>r.plate.blocks[a][2]-r.plate.blocks[b][2])[0];
 r.clue={id,ms:4000};r.hints--;r.streak=0;ding([523,392]);display();tell('Compare the lit region on both pages.');
}
function hit(x,y){
 tick();const r=round;if(book.open||r.ended||r.cool>0)return;
 const search=ids=>[...ids].find(id=>{const [u,v,radius]=r.plate.blocks[id];return Math.hypot(u-x,v-y)<=radius+10});
 const id=search(r.errors);
 if(id===undefined){
  if(search(r.found)!==undefined){tell('This detail is already restored.');return}
  r.misses++;r.streak=0;r.cool=320;if(!r.study)r.time=Math.max(0,r.time-4000);ding([136,108]);
  tell(r.study?'These match. Try another detail.':'These match. Four seconds lost.');refreshClock();burst(x,y,true);if(!r.time)finish(false);return
 }
 r.found.push(id);r.errors.delete(id);if(r.clue?.id===id)r.clue=null;
 r.streak++;const extra=r.streak%3===0&&!r.study?Math.min(5000,r.plate.seconds*1000-r.time):0;
 r.time+=extra;const pts=100+Math.min(5,r.streak-1)*20;r.points+=pts;
 const [u,v,,kind]=r.plate.blocks[id],pitch=[392,440,523,587,659,784,880,1046,1175][r.found.length-1];ding([pitch,pitch*1.5]);
 art(canvases[1],r.errors);display();burst(u,v,false);tell(extra>=1000?`Clean run! +${(extra/1000).toFixed(1)}s on the clock.`:`Restored the ${marks[kind]}.  +${pts} pts`);
 if(!r.errors.size)finish(true)
}
function finish(success){
 const r=round;if(r.ended)return;r.ended=true;r.success=success;
 if(success&&!r.study){
  r.points+=secondsLeft(r.time)*4;
  if(!r.misses&&r.hints===2){record.mint[r.i]=true;r.points+=250}
  record.scores[r.i]=Math.max(record.scores[r.i],r.points);record.runs[r.i]++;keep();
 }
 display();ding(success?[523,659,784,1046]:[294,247,196]);outcome();
}
