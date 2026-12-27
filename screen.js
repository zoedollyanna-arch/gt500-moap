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
 ['Settings','#b2bdca','#545c69','M27 7H37L39 14L46 17L53 14L59 24L53 29V36L59 41L53 50L46 47L39 51L37 58H27L25 51L18 47L11 50L5 41L11 36V29L5 24L11 14L18 17L25 14ZM32 23A9 9 0 1 0 32.1 23'],
 ['Weather','#5cc2ff','#1c6be8','M20 24A10 10 0 1 1 38 19M12 12L8 8M25 6V2M38 11L41 7M18 54H46A10 10 0 0 0 47 34A15 15 0 0 0 19 36A9 9 0 0 0 18 54Z'],
 ['YouTube','#ff5a5a','#e00f1f','M14 15H50Q58 15 58 24V41Q58 50 50 50H14Q6 50 6 41V24Q6 15 14 15ZM27 24V41L42 32.5Z'],
 ['Radio','#ffa24a','#e8447d','M10 24H54V54H10ZM16 24L46 8M20 39A5 5 0 1 0 20.1 39M34 34H47M34 44H47']
]
const homeOrder=[10,9,8,5,0,2,1,4,6,3,7]
const names=['Twinkle','Pulse','Sequence','Wave','Color cycle','Blink','Steady','Off']
const shades=['#e2ecff','#b174ff','#ff293a','#ffcd43','#439dff','#28e8ce','#ff7bc4','#ffb686']
const colorNames=['Ice white','Purple','Red','Yellow','Blue','Mint','Pink','Amber']
let page=-1,fx=0,col=0,level=8,speed=2,screen=10,wide=false,t0=0,elapsed=0,laps=[],track='',note='',mph=60,statusTimer,zone=0
try{let s=JSON.parse(localStorage.getItem('gt5'));if(s&&s.length===7)[fx,col,level,speed,screen,wide,note]=s}catch{}
// Light zones: ceiling stars, Largent logo stars, dashboard strip. Each keeps its own effect, color, brightness and speed.
const zones=[['Ceiling','sky-'],['Largent','name-'],['Dashboard','dash-']],zoneState=[[fx,col,level,speed],[5,0,10,2],[6,1,7,2]]
for(const z of [1,2])try{let s=JSON.parse(localStorage.getItem('gt5'+zones[z][1]));if(s&&s.length===4)zoneState[z]=s}catch{}
function swapZone(z){zoneState[zone]=[fx,col,level,speed];zone=z;[fx,col,level,speed]=zoneState[z]}
function save(){zoneState[zone]=[fx,col,level,speed];try{for(const z of [1,2])localStorage.setItem('gt5'+zones[z][1],JSON.stringify(zoneState[z]));localStorage.setItem('gt5',JSON.stringify([...zoneState[0],screen,wide,note]))}catch{}}
function clock(){return new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:!wide}).replace(/ (AM|PM)/,'')}
function timer(){let x=elapsed+(t0?performance.now()-t0:0);return [Math.floor(x/60000),Math.floor(x/1000%60),Math.floor(x/10%100)].map(n=>String(n).padStart(2,0)).join(' : ')}
function tick(){$('time').textContent=clock();if(page===5)clockTick();if(page===4)$('#watch').textContent=timer()}
function icon(i,dock=false){const [name,a,b,p]=apps[i];return '<button aria-label="'+name+'" class="app" data-page="'+i+'"><span class="icon" style="--top:'+a+';--bottom:'+b+'"><svg viewBox="0 0 64 64"><path fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="'+p+'"/></svg></span>'+(dock?'':name)+'</button>'}
function send(cmd){
 if(sl)location.hash='gt='+cmd+'&s='+Date.now()+(shared?'&m='+shared:'')
 const dest=$('#status');if(!dest)return
 dest.textContent=sl?'Command sent to vehicle':'Preview only • Open in the vehicle to apply'
 clearTimeout(statusTimer);statusTimer=setTimeout(()=>{if(dest.isConnected)dest.textContent=page===0?names[fx]+'  /  '+colorNames[col]:''},2400)
}
function range(id,name,min,max,val){return '<label class="range">'+name+'<input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+val+'"></label>'}
function show(i){
 page=i;main.className=i<0?'home':'';mediaUI()
 if(i<0){main.innerHTML=homeOrder.map(j=>icon(j)).join('');return}
 main.innerHTML='<header>'+(i?apps[i][0]:'<div class="zones">'+zones.map((z,j)=>'<button data-zone="'+j+'" class="'+(j===zone?'active':'')+'">'+z[0]+'</button>').join('')+'</div>')+'<button data-page="-1">Home</button></header><section class="center"></section>'
 const c=$('section')
 if(i===0){
  c.outerHTML='<div class="sky"><canvas width="870" height="212"></canvas><span id="status">'+names[fx]+'  /  '+colorNames[col]+'</span></div><div class="modes">'+names.map((n,j)=>'<button data-mode="'+j+'" class="'+(j===fx?'active':'')+'">'+n+'</button>').join('')+'</div><div class="colors">'+shades.map((h,j)=>'<button aria-label="'+colorNames[j]+'" data-color="'+j+'" class="swatch '+(j===col?'active':'')+'" style="background:'+h+'"></button>').join('')+'</div><div class="row">'+range('level','Brightness',1,10,level)+range('speed','Speed',1,5,speed)+'<button class="apply">Apply</button></div>'
  $('#level').oninput=e=>level=+e.target.value;$('#speed').oninput=e=>speed=+e.target.value
  $('.apply').onclick=()=>{save();send(zones[zone][1]+[fx,col,level,speed].join('-'))}
 }
 if(i===1){
  c.innerHTML='<div class="icon" style="--top:#ff7584;--bottom:#ed123d">♫</div><b id="track"></b><div class="row"><label class="file">Choose audio<input type="file" accept="audio/*"></label><button id="play"></button></div><div class="muted">Local playback only · File access depends on your viewer</div>'
  $('#track').textContent=track||'No track selected'
  const update=()=>{if(page===1)$('#play').textContent=player.paused?'Play':'Pause'};player.onplay=player.onpause=update;update()
  $('input').onchange=e=>{let file=e.target.files[0];if(file){if(player.src)URL.revokeObjectURL(player.src);player.src=URL.createObjectURL(file);$('#track').textContent=track=file.name;$('#play').click()}}
  $('#play').onclick=()=>{stopMedia();if(!track)return $('input').click();if(player.paused)player.play().catch(()=>$('#track').textContent='Playback unavailable');else player.pause()}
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
 if(i===5)clockApp();if(i===8)weatherApp();if(i===9)tubeApp();if(i===10)radioApp()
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
const logo=[[119,29,0],[115,35,0],[111,42,0],[107,48,0],[103,54,0],[100,61,0],[96,67,0],[92,73,0],[88,79,0],[84,86,0],[80,92,0],[77,98,0],[72,104,0],[68,111,0],[65,117,0],[60,123,0],[57,130,0],[53,136,0],[49,142,0],[45,148,0],[41,154,0],[37,161,0],[33,167,0],[29,173,0],[25,179,0],[21,186,0],[25,189,0],[32,187,0],[39,185,0],[46,183,0],[54,181,0],[61,180,0],[68,178,0],[75,176,0],[82,174,0],[89,172,0],[96,170,0],[103,169,0],[110,167,0],[118,165,0],[125,163,0],[132,161,0],[139,159,0],[146,158,0],[153,155,0],[159,151,0],[165,146,0],[171,141,0],[177,136,0],[171,134,0],[164,135,0],[157,136,0],[149,137,0],[142,138,0],[134,140,0],[127,141,0],[120,142,0],[112,144,0],[105,145,0],[98,144,0],[102,138,0],[106,132,0],[111,126,0],[115,119,0],[119,113,0],[123,107,0],[127,101,0],[131,95,0],[135,88,0],[139,82,0],[143,76,0],[147,70,0],[151,64,0],[155,57,0],[159,51,0],[163,45,0],[168,39,0],[171,33,0],[167,29,0],[159,29,0],[151,29,0],[143,29,0],[135,29,0],[127,29,0],[397,62,2],[389,62,2],[381,62,2],[374,62,2],[366,62,2],[358,62,2],[350,63,2],[347,69,2],[344,76,2],[341,83,2],[338,89,2],[335,96,2],[333,103,2],[339,105,2],[346,103,2],[353,101,2],[360,99,2],[365,95,2],[368,88,2],[375,87,2],[383,87,2],[391,87,2],[399,86,2],[404,90,2],[400,95,2],[393,97,2],[386,99,2],[379,101,2],[372,103,2],[364,105,2],[358,107,2],[351,110,2],[344,112,2],[337,114,2],[330,116,2],[323,118,2],[316,120,2],[309,123,2],[302,125,1],[295,127,1],[288,129,1],[281,131,1],[274,133,1],[267,136,1],[260,138,1],[253,140,1],[246,142,1],[239,144,1],[232,146,1],[225,149,1],[218,151,1],[211,153,1],[204,155,1],[197,157,1],[190,159,1],[183,162,1],[177,164,1],[170,167,1],[164,172,1],[159,177,1],[153,183,1],[158,186,1],[165,183,1],[172,181,1],[178,179,1],[185,176,1],[192,174,1],[199,172,1],[206,169,1],[213,167,1],[220,164,1],[227,162,1],[233,160,1],[240,157,1],[247,155,1],[254,153,1],[261,150,1],[261,157,1],[259,164,1],[257,171,1],[254,178,1],[253,185,1],[254,191,1],[262,191,1],[270,191,1],[278,191,1],[285,191,1],[289,185,1],[291,178,1],[293,171,1],[295,164,1],[297,157,1],[299,150,1],[301,143,1],[303,136,1],[309,132,2],[316,130,2],[322,129,2],[319,136,2],[316,143,2],[314,149,2],[311,156,2],[308,163,2],[312,167,2],[320,167,2],[328,167,2],[336,167,2],[339,161,2],[342,154,2],[345,147,2],[347,141,2],[350,134,2],[353,127,2],[357,128,2],[361,134,2],[365,140,2],[369,146,2],[373,152,2],[377,159,2],[381,165,2],[388,167,2],[395,167,2],[403,167,2],[411,167,2],[418,165,2],[415,159,2],[411,153,2],[407,146,2],[403,140,2],[398,134,2],[394,128,2],[395,123,2],[403,121,2],[409,119,2],[416,114,2],[421,110,2],[427,104,2],[431,98,2],[434,91,2],[436,84,2],[436,77,2],[433,70,2],[427,65,2],[420,63,2],[413,62,2],[405,62,2],[264,63,1],[258,69,1],[253,74,1],[248,80,1],[242,86,1],[237,91,1],[231,97,1],[226,103,1],[221,108,1],[215,114,1],[210,120,1],[204,125,1],[199,131,1],[194,137,1],[188,143,1],[184,149,1],[191,149,1],[198,147,1],[205,145,1],[213,143,1],[220,140,1],[227,138,1],[233,134,1],[238,128,1],[243,122,1],[249,117,1],[254,111,1],[260,106,1],[265,100,1],[271,94,1],[272,103,1],[271,111,1],[269,118,1],[271,124,1],[278,123,1],[285,121,1],[292,119,1],[300,117,1],[306,114,1],[307,107,1],[308,99,1],[309,92,1],[311,85,1],[312,77,1],[313,70,1],[312,63,1],[304,63,1],[296,63,1],[288,63,1],[280,63,1],[272,63,1],[228,9,0],[224,15,0],[220,21,0],[216,28,0],[212,34,0],[209,40,0],[205,46,0],[201,52,0],[197,58,0],[202,62,0],[209,61,0],[217,61,0],[223,57,0],[228,51,0],[232,46,0],[237,40,0],[241,34,0],[246,28,0],[251,22,0],[255,17,0],[259,10,0],[251,9,0],[243,9,0],[236,9,0],[499,63,3],[492,64,3],[485,66,3],[478,69,3],[471,71,3],[465,75,3],[459,79,3],[453,84,3],[448,90,3],[443,96,3],[440,102,3],[436,109,3],[434,115,3],[432,123,3],[430,130,3],[430,138,3],[431,145,3],[434,152,3],[438,158,3],[444,162,3],[450,165,3],[458,167,3],[465,167,3],[473,167,3],[481,167,3],[489,167,3],[497,167,3],[505,167,3],[509,162,3],[511,155,3],[514,148,3],[516,141,3],[519,135,3],[522,128,3],[524,121,3],[527,114,3],[529,107,3],[524,104,3],[516,105,3],[508,105,3],[500,105,3],[492,105,3],[485,105,3],[481,111,3],[478,118,3],[477,124,3],[485,124,3],[493,124,3],[494,129,3],[491,136,3],[485,140,3],[478,140,3],[470,140,3],[463,138,3],[457,133,3],[456,126,3],[457,118,3],[459,111,3],[463,105,3],[468,99,3],[474,94,3],[480,91,3],[487,89,3],[495,89,3],[503,89,3],[511,89,3],[519,89,3],[525,85,3],[531,80,3],[536,75,3],[542,70,3],[546,64,3],[539,63,3],[531,63,3],[523,63,3],[515,63,3],[507,63,3],[572,62,4],[564,63,4],[560,69,4],[558,75,4],[555,82,4],[553,89,4],[550,96,4],[547,102,4],[545,109,4],[542,116,4],[540,123,4],[537,130,4],[535,136,4],[532,143,4],[529,150,4],[527,157,4],[524,164,4],[529,167,4],[537,167,4],[545,167,4],[553,167,4],[561,167,4],[568,167,4],[576,167,4],[584,167,4],[592,167,4],[599,166,4],[602,160,4],[605,153,4],[607,146,4],[607,139,4],[600,139,4],[592,139,4],[584,139,4],[576,139,4],[568,139,4],[564,136,4],[566,129,4],[570,124,4],[578,124,4],[586,124,4],[594,124,4],[602,124,4],[609,123,4],[613,117,4],[616,110,4],[619,103,4],[614,100,4],[606,100,4],[598,101,4],[590,101,4],[583,101,4],[577,98,4],[580,91,4],[586,88,4],[594,88,4],[602,88,4],[610,88,4],[617,88,4],[625,88,4],[629,82,4],[632,76,4],[635,69,4],[635,62,4],[627,62,4],[619,62,4],[611,62,4],[603,62,4],[596,62,4],[588,62,4],[580,62,4],[674,62,5],[667,62,5],[659,62,5],[652,64,5],[650,71,5],[647,78,5],[645,85,5],[642,92,5],[640,99,5],[637,105,5],[635,112,5],[632,119,5],[630,126,5],[627,133,5],[625,139,5],[622,146,5],[620,153,5],[617,160,5],[618,167,5],[626,167,5],[633,167,5],[641,167,5],[646,162,5],[648,156,5],[651,149,5],[653,142,5],[655,135,5],[658,128,5],[660,121,5],[663,115,5],[666,112,5],[669,119,5],[672,126,5],[674,132,5],[677,139,5],[680,146,5],[683,152,5],[685,159,5],[688,166,5],[696,167,5],[704,167,5],[711,167,5],[718,164,5],[720,157,5],[722,151,5],[725,144,5],[727,137,5],[729,130,5],[732,123,5],[734,116,5],[736,109,5],[739,102,5],[741,96,5],[743,89,5],[745,82,5],[748,75,5],[750,68,5],[748,62,5],[741,62,5],[733,62,5],[725,62,5],[721,68,5],[719,75,5],[717,82,5],[715,89,5],[712,95,5],[710,102,5],[707,109,5],[705,116,5],[701,111,5],[698,104,5],[695,98,5],[692,91,5],[689,84,5],[686,78,5],[684,71,5],[681,64,5],[771,62,6],[766,66,6],[763,72,6],[760,79,6],[758,86,6],[765,88,6],[772,88,6],[780,88,6],[780,94,6],[778,101,6],[775,108,6],[773,115,6],[770,122,6],[768,128,6],[765,135,6],[763,142,6],[760,149,6],[757,155,6],[755,162,6],[758,167,6],[766,167,6],[774,167,6],[782,167,6],[787,163,6],[789,156,6],[792,149,6],[795,143,6],[797,136,6],[800,129,6],[802,122,6],[805,116,6],[808,109,6],[810,102,6],[813,95,6],[816,89,6],[823,88,6],[831,87,6],[839,87,6],[842,81,6],[846,75,6],[849,68,6],[849,62,6],[841,62,6],[833,62,6],[825,62,6],[818,62,6],[810,62,6],[802,62,6],[794,62,6],[786,62,6],[778,62,6]].map(([x,y,f])=>[x,y,1.7,f])
const strip=Array.from({length:8},(_,i)=>[45+i*98,103,94,i])
function draw(){
 if(page!==0)return
 const ctx=$('canvas').getContext('2d'),t=performance.now()*.001*(.38+.31*speed)
 ctx.clearRect(0,0,870,212)
 for(let [x,y,r,b] of [points,logo,strip][zone]){
  const j=zone?b:Math.floor(y/26.5),k=zone?j:j+b*8
  let f=[.12+.88*((1+Math.sin(t*(1.6+k%5*.32)+k*4.7))/2)**2,.12+.88*(1-Math.cos(2*t))/2,Math.floor(2.7*t)%(zone===1?7:8)===j?1:.055,.07+.93*((1+Math.cos(j*.7854-2*t))/2)**3,1,Math.sin(t*3)>0?1:0,1,0][fx]
  ctx.fillStyle=fx===4?'hsl('+(t*45+j*12+240)+',90%,74%)':shades[col]
  ctx.globalAlpha=f*level/10;ctx.beginPath();if(zone===2)ctx.rect(x,y,r,5);else ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
}
$('nav').innerHTML=[10,9,0].map(j=>icon(j,true)).join('')
brightness();show(-1);applyShared();addEventListener('hashchange',applyShared);tick();setInterval(tick,50);setInterval(draw,40)
