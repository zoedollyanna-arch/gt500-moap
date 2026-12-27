"use strict"
// Clock, Weather, YouTube and Radio. Based on the Largent S-Class and Trackhawk screens.
const STATIONS={"featured":[["rp_main","Radio Paradise · Main Mix","https://stream.radioparadise.com/mp3-192","Eclectic · US"],["hot97","HOT 97 New York","https://playerservices.streamtheworld.com/api/livestream-redirect/WQHTFMAAC.aac","Hip-hop & R&B · US"],["kexp","KEXP 90.3 Seattle","https://kexp.streamguys1.com/kexp160.aac","Indie & alternative · US"],["kprs","Hot 103 Jamz","https://playerservices.streamtheworld.com/api/livestream-redirect/KPRSFMAAC.aac","R&B & hip-hop · US"],["capital_london","Capital FM London","https://media-ssl.musicradio.com/CapitalMP3","Hit music · UK"],["heart_80s","Heart 80s","https://media-ssl.musicradio.com/Heart80sMP3","80s pop · UK"],["wbgo","WBGO Jazz 88.3","https://ais-sa8.cdnstream1.com/3629_128.mp3","Jazz · US"],["rp_mellow","Radio Paradise · Mellow Mix","https://stream.radioparadise.com/mellow-192","Mellow · US"],["wsm","WSM 650 AM Nashville","https://ais-sa8.cdnstream1.com/3666_96.aac","Country · US"],["bbc_ws","BBC World Service","https://stream.live.vc.bbcmedia.co.uk/bbc_world_service","News · UK"]],
"hiphop":[["hot97","HOT 97 New York","https://playerservices.streamtheworld.com/api/livestream-redirect/WQHTFMAAC.aac","Hip-hop & R&B · US"],["power106","Power 106 Los Angeles","https://playerservices.streamtheworld.com/api/livestream-redirect/KPWRAAC.aac","Hip-hop · US"],["hot108","Hot 108 JAMZ","https://live.powerhitz.com/hot108","Hip-hop & R&B · US"]],
"rnb":[["kprs","Hot 103 Jamz","https://playerservices.streamtheworld.com/api/livestream-redirect/KPRSFMAAC.aac","R&B & hip-hop · US"],["funx_slowjamz","FunX Slow Jamz","https://icecast.omroep.nl/funx-slowjamz-bb-mp3","Slow jams · NL"],["classic_rnb_jamz","Classic R&B Jamz","https://cast2.asurahosting.com/proxy/crbjradi/stream","Classic R&B · US"]],
"pop":[["capital_london","Capital FM London","https://media-ssl.musicradio.com/CapitalMP3","Hit music · UK"],["heart_uk","Heart UK","https://media-ssl.musicradio.com/HeartUKMP3","Pop · UK"],["heart_80s","Heart 80s","https://media-ssl.musicradio.com/Heart80sMP3","80s pop · UK"],["swr3","SWR3","https://liveradio.swr.de/sw282p3/swr3/play.mp3","Pop & rock · DE"]],
"rock":[["rp_rock","Radio Paradise · Rock Mix","https://stream.radioparadise.com/rock-192","Rock · US"],["one_live","1LIVE","https://wdr-1live-live.icecastssl.wdr.de/wdr/1live/live/mp3/128/stream.mp3","Pop & rock · DE"],["rdmix_classic_rock","RdMix Classic Rock","https://cast1.torontocast.com:4610/stream","70s 80s 90s rock · CA"]],
"jazz":[["wbgo","WBGO Jazz 88.3","https://ais-sa8.cdnstream1.com/3629_128.mp3","Jazz · US"],["smooth_jazz_lounge","Smooth Jazz Lounge","https://radio4.vip-radios.fm:18060/stream-128kmp3-SmoothJazzLounge","Smooth jazz"]],
"classical":[["wqxr","WQXR 105.9 New York","https://stream.wqxr.org/wqxr","Classical · US"],["classic_fm","Classic FM","https://media-ssl.musicradio.com/ClassicFMMP3","Classical · UK"],["wsmr","WSMR Classical 89.1","https://wusf.streamguys1.com/wsmr-web","Classical · US"]],
"country":[["wsm","WSM 650 AM Nashville","https://ais-sa8.cdnstream1.com/3666_96.aac","Country · US"]],
"electronic":[["los40_dance","LOS40 Dance","https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_DANCE.mp3","Dance · ES"],["intense","Intense Radio","https://secure.live-streams.nl/main","Dance · NL"]],
"latin":[["los40_urban","LOS40 Urban","https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_URBAN.mp3","Reggaeton & urban · ES"],["los40_classic","LOS40 Classic","https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_CLASSIC.mp3","Latin pop classics · ES"],["flaix","Flaix FM","https://stream.flaixfm.cat/icecast","Dance & urban · ES"]],
"reggae":[["irie_fm","IRIE FM Jamaica","https://stream.iriefm.net:8008/stream","Reggae · JM"]],
"gospel":[["klove","K-LOVE","https://maestro.emfcdn.com/stream_for/k-love/iheart/aac","Christian pop · US"],["air1","Air1","https://maestro.emfcdn.com/stream_for/air1/airable/aac","Worship · US"],["afrofusion_gospel","Afrofusion Gospel Radio","https://a10.asurahosting.com:7120/radio.mp3","Gospel · NG"]],
"lofi":[["or_lofi","0R Lo-Fi","https://0nlineradio.radioho.st/0r-lo-fi","Lo-fi beats · DE"],["rp_mellow","Radio Paradise · Mellow Mix","https://stream.radioparadise.com/mellow-192","Mellow · US"]],
"news":[["npr","NPR News","https://npr-ice.streamguys1.com/live.mp3","News · US"],["bbc_ws","BBC World Service","https://stream.live.vc.bbcmedia.co.uk/bbc_world_service","News · UK"],["wnyc","WNYC 93.9 FM","https://fm939.wnyc.org/wnycfm","News & talk · US"],["dlf","Deutschlandfunk","https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3","News · DE"]],
"holiday":[["christmas_vinyl","Christmas Vinyl HD","https://walmradio.com:8443/christmas?type=.mp3","Holiday classics · US"]]}
const PICKS=[{"id":"lTRiuFIWV54","title":"1 A.M Study Session · lofi hip hop","ch":"Lofi Girl","list":""},{"id":"4xDzrJKXOOY","title":"synthwave radio · beats to chill/game to","ch":"Lofi Girl","list":""},{"id":"5yx6BWlEVcY","title":"Chillhop Radio · jazzy & lofi hip hop beats","ch":"Chillhop Music","list":""},{"id":"Dx5qFachd3A","title":"Relaxing Jazz Piano Radio","ch":"Cafe Music BGM","list":""},{"id":"aAkMkVFwAoo","title":"All I Want for Christmas Is You","ch":"Mariah Carey","list":""},{"id":"L_LUpnjgPso","title":"Fireplace Ambience · cozy fire","ch":"Fireplace Atmosphere","list":""}]
const GENRES=[['featured','Featured'],['fav','Favorites'],['hiphop','Hip-Hop','hip hop','rap'],['rnb','R&B','rnb','soul'],['pop','Pop','pop','top 40'],['latin','Latin','latin','reggaeton'],['rock','Rock','rock','classic rock'],['jazz','Jazz','jazz','smooth jazz'],['electronic','Dance','dance','house'],['lofi','Lo-fi','lofi','chillout'],['country','Country','country'],['reggae','Reggae','reggae'],['gospel','Gospel','gospel'],['classical','Classical','classical'],['news','News','news'],['holiday','Holiday','christmas']]
const HOSTS=['https://de1.api.radio-browser.info','https://de2.api.radio-browser.info','https://all.api.radio-browser.info']
const radio=document.querySelector('#radio'),tube=document.querySelector('#tube')
const store=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('gt5'+k));return v==null?d:v}catch{return d}}
const keep=(k,v)=>{try{localStorage.setItem('gt5'+k,JSON.stringify(v))}catch{}}
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
let volume=store('vol',70),genre=store('genre','featured'),listNow=[],listToken=0,found={},host=0,shared='',toastTimer
let now={kind:'',on:false,wait:false,title:'',sub:'',st:null,yt:null},yt=null,ytReady=null,place=store('city',null),fahr=store('fahr',true),wxToken=0
const PLAY='<svg viewBox="0 0 24 24"><path d="M7 4L20 12L7 20Z"/></svg>',PAUSE='<svg viewBox="0 0 24 24"><path d="M6 4H10V20H6ZM14 4H18V20H14Z"/></svg>'
const PREV='<svg viewBox="0 0 24 24"><path d="M5 4H8V20H5ZM20 4V20L9 12Z"/></svg>',NEXT='<svg viewBox="0 0 24 24"><path d="M16 4H19V20H16ZM4 4V20L15 12Z"/></svg>',STOP='<svg viewBox="0 0 24 24"><path d="M6 6H18V18H6Z"/></svg>'
const STAR='<svg viewBox="0 0 24 24"><path d="M12 3L14.8 9L21 9.7L16.4 14L17.7 20.4L12 17.2L6.3 20.4L7.6 14L3 9.7L9.2 9Z"/></svg>'
function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.className='',3200)}
// Some stations refuse requests that say where they came from; YouTube refuses requests that do not.
function referrer(p){$('meta[name=referrer]').content=p}
// The page address carries what is playing, so other people near the car load the same thing.
function share(v,quiet){if(shared===v)return;shared=v;if(!quiet&&sl)location.hash='gt=media&s='+Date.now()+'&m='+v}
function applyShared(){
 const m=(location.hash.match(/&m=([\w.:-]*)/)||[])[1];if(!m||m===shared)return
 shared=m;const [k,id,t]=m.split('.')
 if(k==='off')return pauseAll()
 if(k==='yt'&&/^[\w-]{11}$/.test(id)){const s=Math.round(Date.now()/1000-parseInt(t,36));show(9);playTube({id,start:s>5&&s<10800?s:0},true)}
 if(k==='yl'&&/^[\w-]{12,80}$/.test(id)){show(9);playTube({list:id},true)}
 if(k==='fm')stationById(id).then(st=>st&&playStation(st,true)).catch(()=>{})
}
function get(url,ms=9000){const a=new AbortController(),t=setTimeout(()=>a.abort(),ms);return fetch(url,{signal:a.signal,referrerPolicy:'no-referrer'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).finally(()=>clearTimeout(t))}
/* ---------- playback shared by radio and YouTube ---------- */
function stopMedia(){stopRadio();stopTube();now={kind:'',on:false,wait:false,title:'',sub:'',st:null,yt:null};share('off');mediaUI()}
function stopRadio(){radio.pause();if(radio.getAttribute('src')){radio.removeAttribute('src');radio.load()}}
function pauseAll(){if(now.kind==='fm')radio.pause();if(now.kind==='yt'&&yt&&yt.pauseVideo)yt.pauseVideo();now.on=now.wait=false;mediaUI()}
function toggleMedia(){
 if(!now.kind)return show(10)
 if(now.on||now.wait){pauseAll();return share('off')}
 if(now.kind==='fm')return playStation(now.st)
 if(yt&&yt.playVideo){yt.playVideo();share(tubeCode())}else playTube(now.yt)
}
function setVolume(v){volume=+v;keep('vol',volume);radio.volume=volume/100;if(yt&&yt.setVolume)yt.setVolume(volume)}
function mediaUI(){
 const b=$('#np');b.hidden=!now.kind;b.innerHTML=now.on||now.wait?PAUSE:PLAY
 const m=$('.mp');if(m){
  $('.mp b').textContent=now.title||(page===9?'Nothing playing':'Pick a station');$('.mp small').textContent=now.wait?'Connecting…':now.kind?(now.on?'':'Paused  ·  ')+now.sub:''
  $('.mp .go').innerHTML=now.on||now.wait?PAUSE:PLAY
  const f=$('#fav');if(f){f.hidden=now.kind!=='fm';f.style.color=f.firstChild.style.fill=now.st&&favorites().some(x=>x.id===now.st.id)?'#ffcd43':'#fff'}
 }
 document.querySelectorAll('[data-st]').forEach(e=>e.classList.toggle('active',!!now.st&&now.kind==='fm'&&listNow[e.dataset.st]&&listNow[e.dataset.st].id===now.st.id))
 placeTube()
}
function bar(extra){return '<div class="mp"><div><b></b><small></small></div>'+extra+'<input id="vol" type="range" min="0" max="100" aria-label="Volume" value="'+volume+'"></div>'}
/* ---------- radio ---------- */
const favorites=()=>store('fav',[])
const curated=()=>Object.values(STATIONS).flat().map(station)
function station(a){return {id:a[0],name:a[1],url:a[2],sub:a[3]}}
async function stationById(id){
 const c=curated().find(s=>s.id===id);if(c)return c
 if(!/^[0-9a-f-]{36}$/.test(id))return null
 const r=await directory('/json/stations/byuuid/'+id);return rank(r)[0]||null
}
async function directory(path){
 for(let n=0;n<HOSTS.length;n++){const h=(host+n)%HOSTS.length;try{const r=await get(HOSTS[h]+path);host=h;return r}catch(e){if(n===HOSTS.length-1)throw e}}
}
function rank(raw){
 const ids={},names={},out=[]
 for(const s of raw){
  const url=s.url_resolved||s.url||'',name=(s.name||'').replace(/\s+/g,' ').trim(),key=name.toLowerCase(),codec=(s.codec||'').toLowerCase()
  if(!name||ids[s.stationuuid]||names[key]||!/^https:\/\//i.test(url)||/\.(m3u8|m3u|pls|asx|xspf)(\?|$)/i.test(url)||s.lastcheckok===0||/somafm\.com/i.test(url)||(codec&&codec!=='unknown'&&!/mp3|aac|ogg|opus|mpeg/.test(codec)))continue
  ids[s.stationuuid]=names[key]=1
  const tags=(s.tags||'').split(',').map(t=>t.trim()).filter(Boolean)
  let score=Math.log10((s.clickcount||0)+1)*2+Math.log10((s.votes||0)+1)
  if(tags.length>25)score*=.2;else if(tags.length>14)score*=.5
  if(/^[^a-z0-9]*[#\-_|>]/i.test(name)||/-{2,}>|\|\|/.test(name))score*=.4
  out.push([score,{id:s.stationuuid,name:name.slice(0,70),url,sub:[s.countrycode,tags.slice(0,2).join(', '),s.bitrate?s.bitrate+' kbps':''].filter(Boolean).join(' · ')}])
 }
 return out.sort((a,b)=>b[0]-a[0]).slice(0,40).map(x=>x[1])
}
function playStation(st,quiet){
 player.pause();stopTube();now={kind:'fm',on:false,wait:true,title:st.name,sub:st.sub||'',st,yt:null}
 referrer('no-referrer');radio.src=st.url;radio.volume=volume/100
 const p=radio.play();if(p&&p.catch)p.catch(e=>{if(e.name==='AbortError')return;now.on=now.wait=false;mediaUI();toast(e.name==='NotAllowedError'?'Tap play to start the radio':st.name+' is not answering. Try another station.')})
 share('fm.'+st.id,quiet);mediaUI()
}
radio.onplaying=()=>{if(now.kind==='fm'){now.on=true;now.wait=false;mediaUI()}}
radio.onwaiting=()=>{if(now.kind==='fm'&&!radio.paused){now.wait=true;mediaUI()}}
radio.onpause=()=>{if(now.kind==='fm'){now.on=now.wait=false;mediaUI()}}
function step(d){if(!listNow.length)return;const i=now.st?listNow.findIndex(s=>s.id===now.st.id):-1;playStation(listNow[(i+d+listNow.length)%listNow.length])}
function drawStations(note){
 const box=$('.list');if(!box||page!==10)return
 box.innerHTML=listNow.map((s,i)=>'<button class="item" data-st="'+i+'"><i>'+esc(s.name.replace(/^Radio /,'')[0])+'</i><span><b>'+esc(s.name)+'</b><small>'+esc(s.sub)+'</small></span></button>').join('')+(note?'<p>'+esc(note)+'</p>':'')
 mediaUI()
}
async function loadStations(query){
 const n=++listToken,g=GENRES.find(x=>x[0]===genre)
 if(genre==='fav'&&!query){listNow=favorites();return drawStations(listNow.length?'':'Tap the star while a station plays to keep it here.')}
 const own=query?curated().filter(s=>(s.name+' '+s.sub).toLowerCase().includes(query.toLowerCase())):(STATIONS[genre]||[]).map(station)
 listNow=own;const key=query||genre
 if(found[key]){listNow=own.concat(found[key]);return drawStations('')}
 if(genre==='featured'&&!query)return drawStations('')
 drawStations('Finding more stations…')
 try{
  const q=t=>'&hidebroken=true&is_https=true&order=clickcount&reverse=true&limit='+t
  const paths=query?['/json/stations/search?name='+encodeURIComponent(query)+q(80),'/json/stations/search?tag='+encodeURIComponent(query.toLowerCase())+q(40)]:g.slice(2).map(t=>'/json/stations/search?tag='+encodeURIComponent(t)+'&tagExact=true'+q(60))
  const parts=await Promise.all(paths.map(p=>directory(p).catch(()=>null)))
  if(parts.every(p=>!p))throw Error()
  const names=new Set(own.map(s=>s.name.toLowerCase()));found[key]=rank(parts.filter(Boolean).flat()).filter(s=>!names.has(s.name.toLowerCase()))
  if(n!==listToken)return
  listNow=own.concat(found[key]);drawStations(listNow.length?'':'No stations found. Try another name.')
 }catch{if(n===listToken)drawStations('More stations are unavailable right now.')}
}
function radioApp(){
 $('section').outerHTML='<form><input id="q" type="text" maxlength="60" aria-label="Search stations" placeholder="Search stations, artist style or city"><button>Search</button></form><div class="chips">'+GENRES.map(g=>'<button data-genre="'+g[0]+'" class="'+(g[0]===genre?'active':'')+'">'+g[1]+'</button>').join('')+'</div><div class="list"></div>'+bar('<button id="fav" aria-label="Favorite">'+STAR+'</button><button id="prev" aria-label="Previous station">'+PREV+'</button><button class="go" aria-label="Play or pause"></button><button id="next" aria-label="Next station">'+NEXT+'</button>')
 $('form').onsubmit=e=>{e.preventDefault();const q=$('#q').value.trim();document.querySelectorAll('.chips .active').forEach(x=>x.className=q?'':'active');loadStations(q)}
 $('.chips').onclick=e=>{const g=e.target.dataset.genre;if(!g)return;genre=g;keep('genre',g);$('#q').value='';document.querySelectorAll('.chips button').forEach(x=>x.className=x.dataset.genre===g?'active':'');$('.list').scrollTop=0;loadStations()}
 $('.list').onclick=e=>{const b=e.target.closest('[data-st]');if(b)playStation(listNow[b.dataset.st])}
 $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
 $('#fav').onclick=()=>{if(!now.st)return;const f=favorites(),i=f.findIndex(x=>x.id===now.st.id);if(i<0)f.unshift(now.st);else f.splice(i,1);keep('fav',f.slice(0,40));toast(i<0?'Added to favorites':'Removed from favorites');mediaUI();if(genre==='fav')loadStations()}
 $('.mp .go').onclick=()=>now.kind==='fm'?toggleMedia():listNow.length&&playStation(listNow[0]);$('#vol').oninput=e=>setVolume(e.target.value)
 const a=$('.chips .active');if(a&&a.scrollIntoView)a.scrollIntoView({inline:'center',block:'nearest'})
 loadStations()
}
/* ---------- YouTube ---------- */
function parseTube(s){
 s=(s||'').trim();if(/^[\w-]{11}$/.test(s))return {id:s}
 if(/^(PL|UU|LL|FL|RD|OL|UL)[\w-]{10,}$/.test(s))return {list:s}
 let u;try{u=new URL(/^[a-z]+:\/\//i.test(s)?s:'https://'+s)}catch{return null}
 const h=u.hostname.toLowerCase().replace(/^(www|m|music)\./,'');let id
 if(h==='youtu.be')id=u.pathname.slice(1,12)
 else if(/^youtube(-nocookie)?\.com$/.test(h))id=u.searchParams.get('v')||(u.pathname.match(/^\/(?:embed|shorts|live|v|e)\/([\w-]{11})/)||[])[1]
 else return null
 if(!/^[\w-]{11}$/.test(id||''))id=''
 let list=u.searchParams.get('list')||'';if(!/^[\w-]{10,80}$/.test(list))list=''
 const t=(u.searchParams.get('t')||u.searchParams.get('start')||'').match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/)
 return id||list?{id,list,start:t?(+t[1]||0)*3600+(+t[2]||0)*60+(+t[3]||0):0}:null
}
function tubeCode(){
 if(!now.yt||!now.yt.id)return now.yt&&now.yt.list?'yl.'+now.yt.list.slice(0,40):'off'
 let at=now.yt.start||0;try{at=yt.getCurrentTime()||at}catch{}
 return 'yt.'+now.yt.id+'.'+Math.round(Date.now()/1000-at).toString(36)
}
function api(){
 if(ytReady)return ytReady
 return ytReady=new Promise((ok,no)=>{
  if(window.YT&&window.YT.Player)return ok(window.YT)
  window.onYouTubeIframeAPIReady=()=>ok(window.YT)
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ytReady=null;no(Error())};document.head.append(s)
  setTimeout(()=>{if(!(window.YT&&window.YT.Player)){ytReady=null;no(Error())}},15000)
 })
}
function stopTube(){if(yt){try{yt.destroy()}catch{}yt=null}tube.innerHTML='';if(now.kind==='yt'){now.kind='';now.yt=null;now.on=now.wait=false}}
function playTube(it,quiet){
 player.pause();stopRadio();stopTube();const me={id:it.id||'',list:it.list||'',start:it.start||0}
 now={kind:'yt',on:false,wait:true,title:it.title||'Loading video…',sub:it.ch||'YouTube',st:null,yt:me}
 referrer('strict-origin-when-cross-origin');tube.innerHTML='<div id="ythost"></div>'
 if(page===9)tubeApp();share(tubeCode(),quiet);mediaUI()
 api().then(YT=>{
  if(now.yt!==me)return
  const v={autoplay:1,playsinline:1,rel:0,enablejsapi:1,origin:location.origin,start:me.start};if(me.list){v.listType='playlist';v.list=me.list}
  yt=new YT.Player('ythost',{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',videoId:me.id||undefined,playerVars:v,events:{
   onReady:e=>{if(now.yt===me){e.target.setVolume(volume);e.target.playVideo()}},
   onStateChange:e=>{
    if(now.yt!==me)return
    now.on=e.data===1;now.wait=e.data===3||e.data===-1 // -1: starting, or an ad is showing
    if(e.data===1){const d=(yt.getVideoData&&yt.getVideoData())||{};now.title=d.title||now.title;now.sub=d.author||'YouTube';if(!me.list&&d.video_id)me.id=d.video_id
     const r=store('yt',[]).filter(x=>x.id!==me.id||x.list!==me.list);r.unshift({id:me.id,list:me.list,title:now.title,ch:now.sub});keep('yt',r.slice(0,12))}
    mediaUI()
   },
   onError:e=>{if(now.yt!==me)return;const c=e.data;stopTube();mediaUI();if(page===9)show(9);toast(c===101||c===150||c===153?'The owner of that video does not allow it here.':c===100||c===2?'Video not found.':'That video could not play.')}
  }})
  const f=tube.querySelector('iframe');if(f)f.setAttribute('referrerpolicy','strict-origin-when-cross-origin')
 }).catch(()=>{if(now.yt===me){stopTube();mediaUI();if(page===9)show(9);toast('YouTube is not reachable right now.')}})
}
function tubeApp(){
 const on=now.kind==='yt',recent=store('yt',[]);main.innerHTML='<header>YouTube<button data-page="-1">Home</button></header><form><input id="q" type="text" maxlength="200" aria-label="YouTube link" placeholder="Paste a YouTube link, playlist or video ID"><button>Play</button></form><div id="stage"></div>'+bar((on?'<button id="more" aria-label="Stop and pick another">'+STOP+'</button>':'')+'<button class="go" aria-label="Play or pause"></button>')
 const items=recent.concat(PICKS.filter(p=>!recent.some(r=>r.id===p.id)))
 if(!on)$('#stage').innerHTML='<div class="list">'+items.map((p,i)=>'<button class="item" data-yt="'+i+'">'+(p.id?'<img alt="" src="https://i.ytimg.com/vi/'+p.id+'/mqdefault.jpg">':'<i>▶</i>')+'<span><b>'+esc(p.title)+'</b><small>'+esc(p.ch)+'</small></span></button>').join('')+'</div>'
 $('form').onsubmit=e=>{e.preventDefault();const it=parseTube($('#q').value);if(it)playTube(it);else toast('Paste a YouTube video or playlist link')}
 $('#stage').onclick=e=>{const b=e.target.closest('[data-yt]');if(b)playTube(items[b.dataset.yt])}
 $('.mp .go').onclick=()=>now.kind==='yt'?toggleMedia():playTube(items[0]);if(on)$('#more').onclick=()=>{stopMedia();show(9)}
 $('#vol').oninput=e=>setVolume(e.target.value);mediaUI()
}
function placeTube(){
 const s=page===9&&now.kind==='yt'&&$('#stage')
 if(!s){tube.style.left='-200vw';return}
 const a=s.getBoundingClientRect(),u=$('#unit').getBoundingClientRect(),k=u.width/($('#unit').offsetWidth||1)||1
 Object.assign(tube.style,{left:(a.left-u.left)/k+'px',top:(a.top-u.top)/k+'px',width:a.width/k+'px',height:a.height/k+'px'})
}
addEventListener('resize',placeTube)
/* ---------- clock ---------- */
function clockApp(){
 $('section').outerHTML='<div class="clocks"><div class="card"><span class="muted">Local time</span><div class="big" id="now"></div><span id="day"></span></div><div class="card"><span class="muted">Second Life time</span><div class="big" id="slt"></div><span id="sday" class="muted"></span></div></div><div class="row"><span class="muted" id="zone"></span><button id="hr">'+(wide?'Use 12-hour time':'Use 24-hour time')+'</button></div>'
 $('#hr').onclick=()=>{wide=!wide;save();tick();show(5)};$('#zone').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g,' ').replace('/',' / ');clockTick()
}
let shownSecond=-1
function clockTick(){
 const d=new Date();if(d.getSeconds()===shownSecond&&$('#now').textContent)return
 shownSecond=d.getSeconds()
 const f=(tz,sec)=>{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',second:sec?'2-digit':undefined,hourCycle:wide?'h23':'h12'}).formatToParts(d),x=(p.find(q=>q.type==='dayPeriod')||{}).value;return esc(p.filter(q=>q.type!=='dayPeriod').map(q=>q.value).join('').trim())+(x?'<small>'+x+'</small>':'')}
 const day=tz=>d.toLocaleDateString('en-US',{timeZone:tz,weekday:'long',month:'long',day:'numeric'})
 $('#now').innerHTML=f(undefined,true);$('#slt').innerHTML=f('America/Los_Angeles');$('#day').textContent=day();$('#sday').textContent=day('America/Los_Angeles')
}
/* ---------- weather (Open-Meteo) ---------- */
const sky=c=>c===0?'Clear':c<3?'Partly cloudy':c===3?'Overcast':c<50?'Fog':c<60?'Drizzle':c<70?'Rain':c<80?'Snow':c<85?'Showers':c<90?'Snow showers':'Thunderstorms'
function skyIcon(c,night){
 const cloud=(y=0)=>'<path fill="#eef3ff" d="M18 '+(46+y)+'H47A9.500 9.500 0 0 0 48 '+(27+y)+'A14.500 14.500 0 0 0 20 '+(29+y)+'A8.600 8.600 0 0 0 18 '+(46+y)+'Z"/>',sun=(x,y,r)=>night?'<path fill="#ffe6a3" d="M'+(x+3)+' '+(y-r)+'A'+r+' '+r+' 0 1 0 '+(x+r)+' '+(y+4)+'A'+(r*.8)+' '+(r*.8)+' 0 0 1 '+(x+3)+' '+(y-r)+'Z"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffcf40"/>'
 const drops=(n,col)=>[22,33,44].slice(0,n).map(x=>'<path stroke="'+col+'" stroke-width="3.500" stroke-linecap="round" d="M'+x+' 47L'+(x-3)+' 56"/>').join(''),flakes=[21,33,45].map(x=>'<circle cx="'+x+'" cy="52" r="2.700" fill="#fff"/>').join('')
 const s=c===0?sun(32,32,17):c<3?sun(41,21,11)+cloud(4):c===3?cloud():c<50?cloud(-9)+'<path stroke="#cbd6f2" stroke-width="3.500" stroke-linecap="round" d="M15 46H49M20 54H44"/>':c<60?cloud(-7)+drops(2,'#7fc4ff'):c<70||(c>79&&c<85)?cloud(-7)+drops(3,'#5fb4ff'):c<90?cloud(-7)+flakes:cloud(-7)+'<path fill="#ffcf40" d="M34 38L24 51H32L28 61L42 46H34L38 38Z"/>'
 return '<svg viewBox="0 0 64 64" aria-hidden="true">'+s+'</svg>'
}
function weatherApp(){
 $('section').outerHTML='<form><input id="q" type="text" maxlength="60" aria-label="City" placeholder="Search a city"><button>Search</button><button type="button" id="deg">°'+(fahr?'C':'F')+'</button></form><div id="wx" class="muted">Loading weather…</div><div class="muted" style="font-size:.72em">Weather data by Open-Meteo.com</div>'
 $('form').onsubmit=e=>{e.preventDefault();const q=$('#q').value.trim();if(q)forecast(q)}
 $('#deg').onclick=()=>{fahr=!fahr;keep('fahr',fahr);show(8)};forecast()
}
async function forecast(search){
 const n=++wxToken,out=t=>{const e=$('#wx');if(n===wxToken&&page===8&&e){e.className='muted';e.textContent=t}}
 try{
  let p=place
  if(search||!p){ // first time: the city this computer's clock is set to
   const zone=(Intl.DateTimeFormat().resolvedOptions().timeZone||'').split('/').pop().replace(/_/g,' '),q=search||(/^(utc|gmt|)$/i.test(zone)?'Los Angeles':zone)
   const r=await get('https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name='+encodeURIComponent(q))
   if(!r.results||!r.results.length)return out('City not found. Try a nearby city.')
   const c=r.results[0];p={name:[c.name,c.admin1!==c.name&&c.admin1,c.country_code].filter(Boolean).join(', '),lat:c.latitude,lon:c.longitude}
  }
  const r=await get('https://api.open-meteo.com/v1/forecast?latitude='+p.lat+'&longitude='+p.lon+'&current=temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5'+(fahr?'&temperature_unit=fahrenheit&wind_speed_unit=mph':''))
  if(n!==wxToken||page!==8)return
  place=p;keep('city',p);const c=r.current,d=r.daily,e=$('#wx');e.className=''
  e.innerHTML='<div class="now">'+skyIcon(c.weather_code,!c.is_day)+'<div class="big">'+Math.round(c.temperature_2m)+'°</div><div><h2>'+esc(p.name)+'</h2>'+sky(c.weather_code)+'</div><dl><dt>Feels like</dt><dd>'+Math.round(c.apparent_temperature)+'°</dd><dt>Humidity</dt><dd>'+Math.round(c.relative_humidity_2m)+'%</dd><dt>Wind</dt><dd>'+Math.round(c.wind_speed_10m)+(fahr?' mph':' km/h')+'</dd></dl></div><div class="days">'+d.time.map((t,i)=>'<div><b>'+(i?new Date(t+'T12:00:00').toLocaleDateString('en-US',{weekday:'short'}):'Today')+'</b>'+skyIcon(d.weather_code[i])+'<span>'+Math.round(d.temperature_2m_max[i])+'°  <span class="muted">'+Math.round(d.temperature_2m_min[i])+'°</span></span><small class="muted">Rain '+(d.precipitation_probability_max[i]||0)+'%</small></div>').join('')+'</div>'
 }catch{out('Weather is unavailable right now. Try again in a moment.')}
}
document.querySelector('#np').onclick=toggleMedia
setInterval(()=>{if(page===8)forecast()},900000)
