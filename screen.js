"use strict"
const $=q=>document.querySelector(q),main=$('main'),query=new URLSearchParams(location.search),sl=query.get('sl')==='1'
const apps={
 0:['Lights','#8558fd','#3433d5','M26 7Q27 25 44 28Q27 30 26 50Q23 30 7 28Q23 26 26 7ZM48 4V19M40 12H56M51 38V56M42 47H60'],
 1:['My Car','#ff9a62','#e0402f','M8 40V32L16 28L23 17H42L51 28L57 31V40H51M39 40H25M13 40H8M19 34A6 6 0 1 0 19.1 34M45 34A6 6 0 1 0 45.1 34M18 28H50M33 17V28'],
 3:['Notes','#55e493','#08ad60','M13 8H50V46L40 56H13ZM40 56V45H50M21 19H42M21 29H42M21 39H33'],
 5:['Clock','#434956','#0d101b','M32 7A25 25 0 1 0 32.1 7M32 17V33L43 40'],
 7:['Settings','#b2bdca','#545c69','M27 7H37L39 14L46 17L53 14L59 24L53 29V36L59 41L53 50L46 47L39 51L37 58H27L25 51L18 47L11 50L5 41L11 36V29L5 24L11 14L18 17L25 14ZM32 23A9 9 0 1 0 32.1 23'],
 8:['Weather','#5cc2ff','#1c6be8','M20 24A10 10 0 1 1 38 19M12 12L8 8M25 6V2M38 11L41 7M18 54H46A10 10 0 0 0 47 34A15 15 0 0 0 19 36A9 9 0 0 0 18 54Z'],
 9:['YouTube','#ff5a5a','#e00f1f','M14 15H50Q58 15 58 24V41Q58 50 50 50H14Q6 50 6 41V24Q6 15 14 15ZM27 24V41L42 32.5Z'],
 10:['Radio','#ffa24a','#e8447d','M10 24H54V54H10ZM16 24L46 8M20 39A5 5 0 1 0 20.1 39M34 34H47M34 44H47']
}
const homeOrder=[10,9,8,5,0,1,3,7]
const names=['Twinkle','Pulse','Sequence','Wave','Color cycle','Blink','Steady','Off','Strobe','Flash','Fade'],modeOrder=[0,1,2,3,4,5,6,8,9,10,7]
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),css=c=>'rgb('+c.map(Math.round)+')'
const shades=['#e2ecff','#b174ff','#ff293a','#ffcd43','#439dff','#28e8ce','#ff7bc4','#ffb686'].map(rgb)
const colorNames=['Ice white','Purple','Red','Yellow','Blue','Mint','Pink','Amber']
// Three-colour presets, the same ten as the BMW XM. Color numbers 8-17 in the vehicle.
const mix=[[1,1,1],[.45,.8,1],[.05,.75,.7],[.05,.2,1],[.45,.05,1],[1,.12,.5],[1,.02,.02],[1,.4,.02],[.05,1,.15],[1,.75,.45]].map(c=>c.map(v=>v*255))
const presets=[['Ticket mix','369'],['Glacier','310'],['Aurora','284'],['Sunset','659'],['Orchid','450'],['Lagoon','213'],['Firelight','679'],['Rose gold','579'],['Moonlight','019'],['Neon','354']]
const tint=(c,k)=>c<8?shades[c]:mix[presets[c-8][1][k%3]]
const look=()=>names[fx]+'  /  '+(col<8?colorNames[col]:presets[col-8][0])
let page=-1,fx=0,col=0,level=8,speed=2,screen=10,wide=false,note='',statusTimer,zone=0
try{let s=JSON.parse(localStorage.getItem('gt5'));if(s&&s.length===7)[fx,col,level,speed,screen,wide,note]=s}catch{}
// Auto start: the vehicle puts its saved choice in the address. A change made here counts until the vehicle loads the page with a new choice.
const saved=query.get('auto')||''
let autoStart=saved!=='off'
{const a=store('auto',null);if(a&&a[0]===saved)autoStart=a[1];else keep('auto',null)}
// Light zones: ceiling stars, Largent logo stars, dashboard strip, light under the front lip. Each keeps its own effect, color, brightness and speed.
const zones=[['Ceiling','sky-'],['Largent','name-'],['Dashboard','dash-'],['Under car','lip-']],zoneState=[[fx,col,level,speed],[5,0,10,2],[6,1,7,2],[6,0,8,2]]
for(const z of [1,2])try{let s=JSON.parse(localStorage.getItem('gt5'+zones[z][1]));if(s&&s.length===4)zoneState[z]=s}catch{}
// The vehicle puts the under light it remembers in the address, like auto start.
const lipSaved=/^\d+-\d+-\d+-\d$/.test(query.get('lip')||'')?query.get('lip'):'',lipModes=[6,1,10,4,5,8,9,7]
if(lipSaved)zoneState[3]=lipSaved.split('-').map(Number)
{const a=store('lip',null);if(a&&a[0]===lipSaved&&a[1].length===4)zoneState[3]=a[1];else keep('lip',null)}
function lipSend(){save();keep('lip',[lipSaved,zoneState[3]]);send('lip-'+zoneState[3].join('-'))}
function swapZone(z){zoneState[zone]=[fx,col,level,speed];zone=z;[fx,col,level,speed]=zoneState[z]}
function save(){zoneState[zone]=[fx,col,level,speed];try{for(const z of [1,2])localStorage.setItem('gt5'+zones[z][1],JSON.stringify(zoneState[z]));localStorage.setItem('gt5',JSON.stringify([...zoneState[0],screen,wide,note]))}catch{}}
function clock(){return new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:!wide}).replace(/ (AM|PM)/,'')}
function tick(){$('time').textContent=clock();if(page===5)clockTick()}
function icon(i,dock=false){const [name,a,b,p]=apps[i];return '<button aria-label="'+name+'" class="app" data-page="'+i+'"><span class="icon" style="--top:'+a+';--bottom:'+b+'"><svg viewBox="0 0 64 64"><path fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="'+p+'"/></svg></span>'+(dock?'':name)+'</button>'}
function send(cmd){
 if(sl)location.hash='gt='+cmd+'&s='+Date.now()+(shared?'&m='+shared:'')
 const dest=$('#status');if(!dest)return
 dest.textContent=sl?'Command sent to vehicle':'Preview only • Open in the vehicle to apply'
 clearTimeout(statusTimer);statusTimer=setTimeout(()=>{if(dest.isConnected)dest.textContent=page===0?look():''},2400)
}
function range(id,name,min,max,val){return '<label class="range">'+name+'<input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+val+'"></label>'}
function show(i){
 page=i;main.className=i<0?'home':'';mediaUI()
 if(i<0){main.innerHTML=homeOrder.map(j=>icon(j)).join('');return}
 main.innerHTML='<header>'+(i?apps[i][0]:'<div class="zones">'+zones.map((z,j)=>'<button data-zone="'+j+'" class="'+(j===zone?'active':'')+'">'+z[0]+'</button>').join('')+'</div>')+'<button data-page="-1">Home</button></header><section class="center"></section>'
 const c=$('section')
 if(i===0){
  c.outerHTML='<div class="sky"><canvas width="870" height="212"></canvas><span id="status">'+look()+'</span></div><div class="modes">'+(zone===3?lipModes:modeOrder).map(j=>'<button data-mode="'+j+'" class="'+(j===fx?'active':'')+'">'+(zone===3&&j===6?'On':names[j])+'</button>').join('')+'</div><div class="colors">'+shades.map((h,j)=>'<button aria-label="'+colorNames[j]+'" data-color="'+j+'" class="swatch '+(j===col?'active':'')+'" style="background:'+css(h)+'"></button>').join('')+'</div><div class="presets">'+presets.map((p,j)=>'<button data-preset="'+(j+8)+'" class="'+(j+8===col?'active':'')+'"><i style="background:linear-gradient(90deg,'+[0,1,2].map(k=>css(tint(j+8,k))+' '+k*33.4+'% '+(k+1)*33.3+'%').join(',')+')"></i>'+p[0]+'</button>').join('')+'</div><div class="row">'+range('level','Brightness',1,10,level)+range('speed','Speed',1,5,speed)+(zone===3?'':'<button class="apply">Apply</button>')+'</div>'
  $('#level').oninput=e=>level=+e.target.value;$('#speed').oninput=e=>speed=+e.target.value
  if(zone===3)$('#level').onchange=$('#speed').onchange=lipSend
  else $('.apply').onclick=()=>{save();send(zones[zone][1]+[fx,col,level,speed].join('-'))}
 }
 if(i===1){
  const pair=(kind,side,title,a,b)=>'<div class="ctl"><b>'+title+'</b><button data-cmd="'+kind+'-'+side+'-'+a.toLowerCase()+'">'+a+'</button><button data-cmd="'+kind+'-'+side+'-'+b.toLowerCase()+'">'+b+'</button></div>'
  c.outerHTML='<div class="auto"><span><b>Auto start</b><small>Starts the engine when you walk up to the car</small></span><div class="seg"><button data-auto="on" class="'+(autoStart?'active':'')+'">On</button><button data-auto="off" class="'+(autoStart?'':'active')+'">Off</button></div></div><div class="sides">'+[['l','Driver'],['r','Passenger']].map(([k,n])=>'<div class="side"><h2>'+n+'</h2>'+pair('win',k,'Window','Up','Down')+pair('door',k,'Door','Open','Close')+'</div>').join('')+'</div><div id="status" class="muted"></div>'
 }
 if(i===3){c.outerHTML='<textarea maxlength="2500" placeholder="Trip notes"></textarea><div class="muted">Saved on this device only</div>';$('textarea').value=note;$('textarea').oninput=e=>{note=e.target.value;save()}}
 if(i===5)clockApp();if(i===8)weatherApp();if(i===9)tubeApp();if(i===10)radioApp()
 if(i===7){c.innerHTML='<div class="row">'+range('dim','Display',3,10,screen)+'<button id="hr">'+(wide?'24-hour':'12-hour')+'</button></div><button data-page="0">Cabin light settings</button><div class="muted">Shelby GT500　/　'+(sl?'Vehicle display':'Preview')+'</div>';$('#dim').oninput=e=>{screen=+e.target.value;brightness();save()};$('#hr').onclick=()=>{wide=!wide;save();tick();show(7)}}
}
function brightness(){$('#unit').style.filter='brightness('+screen/10+')'}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 let d=b.dataset
 if(b.id==='home')show(-1)
 if('page' in d)show(+d.page)
 if('zone' in d){swapZone(+d.zone);show(0)}
 if('mode' in d){fx=+d.mode;show(0);if(zone===3)lipSend()}
 if('color' in d){col=+d.color;if(fx===4||zone===3&&fx===7)fx=zone===3?6:0;show(0);if(zone===3)lipSend()}
 if('preset' in d){ // ceiling stars and the logo change together
  col=+d.preset;if(zone===3){if(fx===4||fx===7)fx=6;show(0);lipSend();return}
  if(fx===4||fx===6||fx===7)fx=0
  if(zone<2)zoneState[1-zone]=[fx,col,level,speed]
  save();show(0);send((zone<2?'roof-':'dash-')+[fx,col,level,speed].join('-'))
 }
 if('auto' in d){autoStart=d.auto==='on';keep('auto',[saved,autoStart]);show(1);send('auto-'+d.auto)}
 if('cmd' in d)send(d.cmd)
})
const points=Array.from({length:300},(_,i)=>[Math.random()*870,Math.random()*212,.75+Math.random()*1.8,i%2])
const logo=[[21,63,0],[21,71,0],[21,79,0],[21,88,0],[21,96,0],[21,104,0],[21,112,0],[21,121,0],[21,129,0],[21,137,0],[21,145,0],[29,145,0],[37,145,0],[46,145,0],[54,145,0],[62,145,0],[70,145,0],[78,145,0],[86,145,0],[94,145,0],[102,145,0],[110,145,0],[110,136,0],[109,127,0],[101,127,0],[94,127,0],[86,127,0],[78,127,0],[71,127,0],[63,127,0],[55,127,0],[48,127,0],[40,127,0],[39,120,0],[39,112,0],[39,104,0],[39,96,0],[39,88,0],[39,80,0],[39,72,0],[39,64,0],[31,63,0],[125,63,0],[125,72,0],[126,80,0],[126,89,0],[127,97,0],[133,97,0],[140,97,0],[141,89,0],[142,81,0],[142,73,0],[143,64,0],[134,63,0],[210,64,1],[206,70,1],[202,76,1],[198,83,1],[194,89,1],[190,95,1],[186,101,1],[182,107,1],[178,114,1],[174,120,1],[170,126,1],[166,132,1],[162,138,1],[158,145,1],[164,145,1],[172,145,1],[179,145,1],[183,139,1],[187,132,1],[192,126,1],[196,119,1],[200,113,1],[204,107,1],[208,100,1],[213,94,1],[217,87,1],[221,81,1],[226,88,1],[230,94,1],[234,101,1],[238,107,1],[243,114,1],[247,120,1],[251,127,1],[255,133,1],[259,140,1],[265,145,1],[275,145,1],[284,145,1],[281,139,1],[277,132,1],[272,126,1],[268,119,1],[264,113,1],[260,107,1],[256,100,1],[252,94,1],[247,88,1],[243,81,1],[239,75,1],[235,69,1],[230,63,1],[223,63,1],[217,63,1],[299,63,2],[299,72,2],[300,80,2],[308,81,2],[316,81,2],[324,81,2],[332,81,2],[340,81,2],[348,81,2],[356,81,2],[364,81,2],[372,81,2],[378,88,2],[378,97,2],[372,102,2],[364,102,2],[356,102,2],[348,102,2],[340,102,2],[332,102,2],[324,102,2],[316,102,2],[308,102,2],[300,102,2],[299,110,2],[299,119,2],[299,128,2],[299,137,2],[300,145,2],[308,145,2],[317,145,2],[317,136,2],[317,128,2],[318,120,2],[326,120,2],[334,120,2],[342,120,2],[350,120,2],[358,120,2],[362,126,2],[366,132,2],[370,139,2],[375,145,2],[382,145,2],[389,145,2],[396,145,2],[392,138,2],[388,132,2],[384,126,2],[379,119,2],[385,115,2],[391,109,2],[395,103,2],[396,95,2],[396,88,2],[395,80,2],[391,73,2],[386,68,2],[379,64,2],[372,63,2],[364,63,2],[356,63,2],[348,63,2],[340,63,2],[331,63,2],[323,63,2],[315,63,2],[307,63,2],[516,95,3],[508,95,3],[500,95,3],[492,95,3],[484,95,3],[475,95,3],[467,95,3],[459,95,3],[451,95,3],[443,96,3],[443,105,3],[444,113,3],[452,113,3],[460,113,3],[467,113,3],[475,113,3],[483,113,3],[490,113,3],[498,113,3],[498,123,3],[493,127,3],[485,127,3],[477,127,3],[468,127,3],[460,127,3],[452,127,3],[444,127,3],[436,127,3],[429,120,3],[429,112,3],[429,104,3],[429,96,3],[429,88,3],[432,82,3],[440,81,3],[448,81,3],[457,81,3],[465,81,3],[474,81,3],[482,81,3],[490,81,3],[499,81,3],[507,81,3],[515,81,3],[513,74,3],[507,68,3],[501,65,3],[493,63,3],[485,63,3],[477,63,3],[469,63,3],[461,63,3],[452,63,3],[444,63,3],[436,63,3],[428,64,3],[422,67,3],[416,73,3],[412,80,3],[411,87,3],[411,95,3],[411,104,3],[411,112,3],[411,120,3],[412,128,3],[415,135,3],[421,140,3],[428,144,3],[435,145,3],[444,145,3],[452,145,3],[460,145,3],[468,145,3],[476,145,3],[485,145,3],[493,145,3],[500,144,3],[507,140,3],[512,134,3],[516,127,3],[516,119,3],[516,111,3],[516,103,3],[531,64,4],[531,73,4],[532,81,4],[540,81,4],[549,81,4],[557,81,4],[565,81,4],[574,81,4],[582,81,4],[590,81,4],[599,81,4],[607,81,4],[615,81,4],[623,80,4],[623,71,4],[622,63,4],[614,63,4],[606,63,4],[597,63,4],[589,63,4],[581,63,4],[572,63,4],[564,63,4],[555,63,4],[547,63,4],[539,63,4],[531,96,4],[531,105,4],[532,113,4],[540,113,4],[548,113,4],[557,113,4],[565,113,4],[573,113,4],[582,113,4],[590,113,4],[598,113,4],[607,113,4],[615,113,4],[623,112,4],[623,103,4],[622,95,4],[614,95,4],[606,95,4],[597,95,4],[589,95,4],[580,95,4],[572,95,4],[564,95,4],[555,95,4],[547,95,4],[538,95,4],[531,129,4],[531,137,4],[532,145,4],[540,145,4],[548,145,4],[557,145,4],[565,145,4],[573,145,4],[582,145,4],[590,145,4],[598,145,4],[607,145,4],[615,145,4],[623,145,4],[623,136,4],[622,127,4],[614,127,4],[606,127,4],[597,127,4],[589,127,4],[580,127,4],[572,127,4],[564,127,4],[555,127,4],[547,127,4],[538,127,4],[638,63,5],[638,71,5],[638,80,5],[638,88,5],[638,96,5],[638,104,5],[638,113,5],[638,121,5],[638,129,5],[638,137,5],[639,145,5],[647,145,5],[656,145,5],[656,137,5],[656,129,5],[656,121,5],[656,113,5],[656,105,5],[656,97,5],[657,89,5],[663,94,5],[668,100,5],[674,106,5],[680,111,5],[686,117,5],[691,122,5],[697,128,5],[703,134,5],[709,139,5],[714,145,5],[724,145,5],[733,145,5],[733,137,5],[733,128,5],[733,120,5],[733,112,5],[733,104,5],[733,95,5],[733,87,5],[733,79,5],[733,71,5],[732,63,5],[723,63,5],[715,64,5],[715,72,5],[715,79,5],[715,87,5],[715,95,5],[715,103,5],[715,111,5],[714,119,5],[708,114,5],[703,108,5],[697,103,5],[691,97,5],[685,91,5],[680,86,5],[674,80,5],[668,75,5],[662,69,5],[657,63,5],[647,63,5],[747,64,6],[747,72,6],[747,80,6],[755,81,6],[764,81,6],[772,81,6],[781,81,6],[789,81,6],[789,89,6],[789,97,6],[789,105,6],[789,113,6],[789,122,6],[789,130,6],[789,138,6],[790,145,6],[798,145,6],[807,145,6],[807,137,6],[807,129,6],[807,121,6],[807,113,6],[807,105,6],[807,97,6],[807,89,6],[807,81,6],[815,81,6],[824,81,6],[833,81,6],[841,81,6],[849,80,6],[849,71,6],[848,63,6],[840,63,6],[832,63,6],[825,63,6],[817,63,6],[809,63,6],[801,63,6],[793,63,6],[785,63,6],[777,63,6],[770,63,6],[762,63,6],[754,63,6]].map(([x,y,f])=>[x,y,1.7,f])
const strip=Array.from({length:8},(_,i)=>[45+i*98,103,94,i])
function draw(){
 if(page!==0)return
 const ctx=$('canvas').getContext('2d'),t=performance.now()*.001*(.38+.31*speed),n=zone===1?7:8,flash=t%1.4
 ctx.clearRect(0,0,870,212)
 if(zone===3){ // the nose of the car with its light on the ground
  let f=[1,(1-Math.cos(2*t))/2,1,1,1,Math.sin(t*3)>0?1:0,1,0,Math.floor(t*8)%2?0:1,flash<.1||flash>.2&&flash<.3?1:0,1][fx]*level/10,c=tint(col,0)
  if(fx===4)c=[0,1,2].map(i=>153+102*Math.cos(t*.785-i*2.094))
  else if(fx===10||col>7){const a=Math.floor(t*.35),u=t*.35-a,to=col<8?shades[(col+a+1)%8]:tint(col,a+1);c=(col<8?shades[(col+a)%8]:tint(col,a)).map((v,i)=>v+(to[i]-v)*u)}
  const g=ctx.createRadialGradient(0,0,0,0,0,1),k=c.map(Math.round).join()
  g.addColorStop(0,'rgba('+k+','+.95*f+')');g.addColorStop(.55,'rgba('+k+','+.5*f+')');g.addColorStop(1,'rgba('+k+',0)')
  ctx.globalAlpha=1;ctx.save();ctx.translate(435,166);ctx.scale(285,34);ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
  const p=(d,s,w)=>{const q=new Path2D(d);if(s){ctx.lineWidth=w||2;ctx.strokeStyle=s;ctx.stroke(q)}else{ctx.fillStyle='#0d0f18';ctx.fill(q)}}
  const body='M205 152L212 92Q220 66 262 58L330 26Q435 14 540 26L608 58Q650 66 658 92L665 152Q435 166 205 152Z'
  p(body);p(body,'#5d6484');p('M320 74H550L534 106H336Z','#5d6484');p('M322 122H548L536 142H334Z','#454b66');p('M232 86L300 80L294 92L238 100ZM638 86L570 80L576 92L632 100Z','#dfe6ff');p('M262 58Q435 42 608 58','#454b66')
  return
 }
 for(let [x,y,r,b] of [points,logo,strip][zone]){
  const j=zone?b:Math.floor(y/26.5),k=zone?j:j+b*8
  const f=[.12+.88*((1+Math.sin(t*(1.6+k%5*.32)+k*4.7))/2)**2,.12+.88*(1-Math.cos(2*t))/2,Math.floor(2.7*t)%n===j?1:.055,.07+.93*((1+Math.cos(j*.7854-2*t))/2)**3,1,Math.sin(t*3+(zone?0:k*2.4))>0?1:0,1,0,Math.floor(t*8)%2?.05:1,flash<.1||flash>.2&&flash<.3?1:.05,1][fx]
  let c=tint(col,k)
  if(fx===10){const a=Math.floor(t*.35),u=t*.35-a,to=col<8?shades[(col+a+1)%8]:tint(col,k+a+1);c=(col<8?shades[(col+a)%8]:tint(col,k+a)).map((v,i)=>v+(to[i]-v)*u)}
  ctx.fillStyle=fx===4?'hsl('+(t*45+j*12+240)+',90%,74%)':css(c)
  ctx.globalAlpha=f*level/10;ctx.beginPath();if(zone===2)ctx.rect(x,y,r,5);else ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
}
$('nav').innerHTML=[10,9,0].map(j=>icon(j,true)).join('')
brightness();show(-1);applyShared();addEventListener('hashchange',applyShared);tick();setInterval(tick,50);setInterval(draw,40)
