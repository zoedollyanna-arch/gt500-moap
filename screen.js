"use strict"
const $=q=>document.querySelector(q),main=$('main'),player=$('#player'),sl=new URLSearchParams(location.search).get('sl')==='1'
const apps=[
 ['Lights','#8558fd','#3433d5','M26 7Q27 25 44 28Q27 30 26 50Q23 30 7 28Q23 26 26 7ZM48 4V19M40 12H56M51 38V56M42 47H60'],
 ['Music','#ff7584','#ed123d','M23 47V17L51 10V40M23 24L51 17M22 47a7 6 0 1 1-14 3a7 6 0 1 1 14-3M51 40a7 6 0 1 1-14 3a7 6 0 1 1 14-3'],
 ['Paint','#ffb568','#fa5419','M9 35L35 9L55 29L29 55ZM34 28L10 5M14 39H44M52 40Q42 54 52 56Q63 55 52 40Z'],
 ['Notes','#55e493','#08ad60','M13 8H50V46L40 56H13ZM40 56V45H50M21 19H42M21 29H42M21 39H33'],
 ['Lap Timer','#ff5162','#ba1242','M32 15A21 21 0 1 0 32.1 15M26 6H38M32 6V15M48 20L54 14M32 35L43 24'],
 ['Clock','#434956','#0d101b','M32 7A25 25 0 1 0 32.1 7M32 17V33L43 40'],
 ['Speed Units','#4fd1ff','#1569eb','M7 42A26 26 0 1 1 57 42M32 38L48 22M20 49H44M15 32H11M53 32H49M32 12V16'],
 ['Settings','#b2bdca','#545c69','M27 7H37L39 14L46 17L53 14L59 24L53 29V36L59 41L53 50L46 47L39 51L37 58H27L25 51L18 47L11 50L5 41L11 36V29L5 24L11 14L18 17L25 14ZM32 23A9 9 0 1 0 32.1 23']
]
const names=['Twinkle','Pulse','Sequence','Wave','Color cycle','Blink','Steady','Off']
const shades=['#e2ecff','#b174ff','#ff293a','#ffcd43','#439dff','#28e8ce','#ff7bc4','#ffb686']
const colorNames=['Ice white','Purple','Red','Yellow','Blue','Mint','Pink','Amber']
let page=-1,fx=0,col=0,level=8,speed=2,screen=10,wide=false,t0=0,elapsed=0,laps=[],track='',note='',mph=60,statusTimer,zone=0,other=[6,1,7,2]
try{let s=JSON.parse(localStorage.getItem('gt5'));if(s&&s.length===7)[fx,col,level,speed,screen,wide,note]=s}catch{}
try{let s=JSON.parse(localStorage.getItem('gt5dash'));if(s&&s.length===4)other=s}catch{}
// zone 0 is the headliner, zone 1 the dashboard strip. Each keeps its own effect, color, brightness and speed.
function swapZone(z){if(z===zone)return;const now=[fx,col,level,speed];[fx,col,level,speed]=other;other=now;zone=z}
function save(){const a=[fx,col,level,speed],sky=zone?other:a,dash=zone?a:other;try{localStorage.setItem('gt5dash',JSON.stringify(dash));localStorage.setItem('gt5',JSON.stringify([...sky,screen,wide,note]))}catch{}}
function clock(){return new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:!wide}).replace(/ (AM|PM)/,'')}
function timer(){let x=elapsed+(t0?performance.now()-t0:0);return [Math.floor(x/60000),Math.floor(x/1000%60),Math.floor(x/10%100)].map(n=>String(n).padStart(2,0)).join(' : ')}
function tick(){$('time').textContent=clock();if(page===5)$('#now').textContent=clock();if(page===4)$('#watch').textContent=timer()}
function icon(i,dock=false){const [name,a,b,p]=apps[i];return '<button aria-label="'+name+'" class="app" data-page="'+i+'"><span class="icon" style="--top:'+a+';--bottom:'+b+'"><svg viewBox="0 0 64 64"><path fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="'+p+'"/></svg></span>'+(dock?'':name)+'</button>'}
function send(cmd){
 if(sl)location.hash='gt='+cmd+'&s='+Date.now()
 const dest=$('#status')
 dest.textContent=sl?'Command sent to vehicle':'Preview only • Open in the vehicle to apply'
 clearTimeout(statusTimer);statusTimer=setTimeout(()=>{if(dest.isConnected)dest.textContent=page===0?names[fx]+'  /  '+colorNames[col]:''},2400)
}
function range(id,name,min,max,val){return '<label class="range">'+name+'<input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+val+'"></label>'}
function show(i){
 page=i;main.className=i<0?'home':''
 if(i<0){main.innerHTML=apps.map((a,j)=>icon(j)).join('');return}
 main.innerHTML='<header>'+(i?apps[i][0]:'<div class="zones"><button data-zone="0" class="'+(zone?'':'active')+'">Ceiling</button><button data-zone="1" class="'+(zone?'active':'')+'">Dashboard</button></div>')+'<button data-page="-1">Home</button></header><section class="center"></section>'
 const c=$('section')
 if(i===0){
  c.outerHTML='<div class="sky"><canvas width="870" height="212"></canvas><span id="status">'+names[fx]+'  /  '+colorNames[col]+'</span></div><div class="modes">'+names.map((n,j)=>'<button data-mode="'+j+'" class="'+(j===fx?'active':'')+'">'+n+'</button>').join('')+'</div><div class="colors">'+shades.map((h,j)=>'<button aria-label="'+colorNames[j]+'" data-color="'+j+'" class="swatch '+(j===col?'active':'')+'" style="background:'+h+'"></button>').join('')+'</div><div class="row">'+range('level','Brightness',1,10,level)+range('speed','Speed',1,5,speed)+'<button class="apply">Apply</button></div>'
  $('#level').oninput=e=>level=+e.target.value;$('#speed').oninput=e=>speed=+e.target.value
  $('.apply').onclick=()=>{save();send((zone?'dash-':'sky-')+[fx,col,level,speed].join('-'))}
 }
 if(i===1){
  c.innerHTML='<div class="icon" style="--top:#ff7584;--bottom:#ed123d">♫</div><b id="track"></b><div class="row"><label class="file">Choose audio<input type="file" accept="audio/*"></label><button id="play"></button></div><div class="muted">Local playback only · File access depends on your viewer</div>'
  $('#track').textContent=track||'No track selected'
  const update=()=>{if(page===1)$('#play').textContent=player.paused?'Play':'Pause'};player.onplay=player.onpause=update;update()
  $('input').onchange=e=>{let file=e.target.files[0];if(file){if(player.src)URL.revokeObjectURL(player.src);player.src=URL.createObjectURL(file);$('#track').textContent=track=file.name;$('#play').click()}}
  $('#play').onclick=()=>{if(!track)return $('input').click();if(player.paused)player.play().catch(()=>$('#track').textContent='Playback unavailable');else player.pause()}
 }
 if(i===2){
  c.outerHTML='<div class="tiles">'+['Purple','Red','Black','Yellow'].map((n,j)=>'<button class="paint" data-paint="'+n+'"><i style="--paint:'+['#ab71df','#cf172b','#090911','#ffbf0c'][j]+'"></i>'+n+'</button>').join('')+'</div><div class="muted">Body • FV1 spokes • Seat stitching</div><div id="status" class="muted"></div>'
 }
 if(i===3){c.outerHTML='<textarea maxlength="2500" placeholder="Trip notes"></textarea><div class="muted">Saved on this device only</div>';$('textarea').value=note;$('textarea').oninput=e=>{note=e.target.value;save()}}
 if(i===4){
  c.innerHTML='<div class="big" id="watch">'+timer()+'</div><div class="row"><button id="go">'+(t0?'Stop':'Start')+'</button><button id="lap">Split</button><button id="reset">Reset</button></div><div id="laplist">'+laps.join('<br>')+'</div>'
  $('#go').onclick=()=>{if(t0){elapsed+=performance.now()-t0;t0=0}else t0=performance.now();show(4)}
  $('#lap').onclick=()=>{if(t0){laps.unshift('Split '+(laps.length+1)+'　'+timer());show(4)}}
  $('#reset').onclick=()=>{t0=elapsed=0;laps=[];show(4)}
 }
 if(i===5)c.innerHTML='<div class="big" id="now">'+clock()+'</div>'+new Date().toLocaleDateString('en-US',{dateStyle:'full'})
 if(i===6){c.innerHTML='<div class="big" id="units"></div>'+range('mph','mph',0,240,mph)+'<div class="muted">Speed converter</div>';$('#mph').style.flex='1';$('.range').style='flex:0;width:80%';let convert=()=>$('#units').textContent=mph+' mph · '+Math.round(mph*1.609344)+' km/h';$('#mph').oninput=e=>{mph=+e.target.value;convert()};convert()}
 if(i===7){c.innerHTML='<div class="row">'+range('dim','Display',3,10,screen)+'<button id="hr">'+(wide?'24-hour':'12-hour')+'</button></div><button data-page="0">Cabin light settings</button><div class="muted">Shelby GT500　/　'+(sl?'Vehicle display':'Preview')+'</div>';$('#dim').oninput=e=>{screen=+e.target.value;brightness();save()};$('#hr').onclick=()=>{wide=!wide;save();tick();show(7)}}
}
function brightness(){$('#unit').style.filter='brightness('+screen/10+')'}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 let d=b.dataset
 if(b.id==='home')show(-1)
 if('page' in d)show(+d.page)
 if('zone' in d){swapZone(+d.zone);show(0)}
 if('mode' in d){fx=+d.mode;show(0)}
 if('color' in d){col=+d.color;if(fx===4)fx=0;show(0)}
 if('paint' in d)send(d.paint)
})
const points=Array.from({length:300},(_,i)=>[Math.random()*870,Math.random()*212,.75+Math.random()*1.8,i%2])
const strip=Array.from({length:8},(_,i)=>[45+i*98,103,94,i])
function draw(){
 if(page!==0)return
 const ctx=$('canvas').getContext('2d'),t=performance.now()*.001*(.38+.31*speed)
 ctx.clearRect(0,0,870,212)
 for(let [x,y,r,b] of zone?strip:points){
  const j=zone?b:Math.floor(y/26.5),k=zone?j:j+b*8
  let f=[.12+.88*((1+Math.sin(t*(1.6+k%5*.32)+k*4.7))/2)**2,.12+.88*(1-Math.cos(2*t))/2,Math.floor(2.7*t)%8===j?1:.055,.07+.93*((1+Math.cos(j*.7854-2*t))/2)**3,1,Math.sin(t*3)>0?1:0,1,0][fx]
  ctx.fillStyle=fx===4?'hsl('+(t*45+j*12+240)+',90%,74%)':shades[col]
  ctx.globalAlpha=f*level/10;ctx.beginPath();if(zone)ctx.rect(x,y,r,5);else ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
}
$('nav').innerHTML=[0,1,2].map(j=>icon(j,true)).join('')
brightness();show(-1);tick();setInterval(tick,50);setInterval(draw,40)
