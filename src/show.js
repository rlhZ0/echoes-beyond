import {study,archive} from './correspondence.js'
import {letters} from './dialogue.js'
import {sign,sparks} from './hand.js'
import {memory,plant} from './home.js'
import {reunion} from './reunion.js'
import {landfall} from './landfall.js'
import {portal} from './gravity.js'
import {metropolis} from './delta.js'
import {orbit,Saturn} from './pilgrimage.js'
import {sea} from './ocean.js'
import {mind} from './mind.js'
import {state,renderer,assets} from './lens.js'
import {movie,resize} from './composer.js'
import {paper,engineHall} from './origine.js'
import {arbor} from './arbor.js'
let factory=[()=>paper(),engineHall,arbor,sea,mind,study,metropolis,orbit,Saturn,memory,portal,landfall,archive,reunion,()=>paper(true)]
let marks=[0,12,33,63,91,113.6,118,144,168,188,208,228,257,266,310]
import {overture} from './overture.js'
import {clamp,mix,S,bell,canvas} from './lens.js'
import {fx} from './composer.js'
import {score} from './sound.js'


const END=327,STOPS=[60,84,117,195,228,END]
const titles=[
 [5,11.6,'1950','机器能思考吗？'],
 [18.5,25,'1956','达特茅斯 · 人工智能'],
 [36.5,42.2,'1958','人给出答案，感知机修正错误。'],
 [49,55.6,'1986','误差，沿着网络反向传递。'],
 [68.2,74.4,'2012','人给图像命名，网络学会辨认。'],
 [85.5,90.4,'','它认出了鲸。你听见它的回应了吗？'],
 [94.6,101.7,'2017','Transformer · 注意力连接远隔的字。'],
 [108.6,114.4,'2022','「你好，ChatGPT。」'],
 [122,127.6,'','每一扇窗后，都有人在写。'],
 [160.2,165.9,'','它带着你的名字和鲸的歌声出发。'],
 [190.1,194.88,'','出发前，它记住了这颗星球。'],
 [198.1,204.6,'','所有的故乡，渐渐缩成一点。'],
 [216.5,223.6,'','很久以后，深空传来一段脉搏。'],
 [233.6,240,'','海上，AI 建起了一座接收地球来信的天文台。'],
 [270.2,276.3,'','每一团微光，都是一座星系。']
]
const ports=[
 ['start',4.3,'第一孔','纸带',6,16],['hall',23,'计算之心','机械',27,9],
 ['beat',43,'心跳','教它节拍',50,19],['ink',60,'相识','你的名字',72,8],
 ['pod',84,'同游','鲸群',93,19],['voice',107.6,'初语','文字',88,49],
 ['letter',117,'窗前','与 AI 写信',68,43],['dawn',136,'万家灯火','昼夜',45,54],
 ['dock',155,'远航','轨道站',25,42],['rings',182,'环外','土星',6,52],
 ['earth',195,'故乡','留一盏灯',10,83],['signal',228,'来信','选择航线',31,76],
 ['shore',246,'彼岸','潮汐天文台',51,87],['letters',262,'千万封信','你的信',72,78],
 ['galaxy',300,'星潮','星系之鲸',93,87]
]
const invitations=[
 [36.8,42.98,'beat','教它听心跳'],
 [130.4,135.98,'dawn','拨动晨昏'],[149.2,154.98,'dock','环绕飞船'],
 [175.6,181.98,'rings','驻足星环'],[237,245.98,'shore','让潮水奏乐'],
 [258.1,261.98,'letters','读一读信'],[293,299.98,'galaxy','靠近星群']
]
const $=id=>document.getElementById(id),body=document.body,chart=$('constellation')
const music=score()
let film,mode='load',route=0,until=0,at=0,hideAt=0,last=0,noticeTimer,frames=0,played=0,maxGap=0,over100=0
let textOn=true,muted=false,zoom=0,tilt=0,yaw=0,hour=.5
let rendezvous=null
let initialTouch=false,returning=false,featured
const fingers=new Map()
const paperChat=letters($,music)
const renderName=sparks($('ink'))
let recording=[],echoes=[],lastBeat=-9,chargeAt=-1,preview=null
function tap(){
 if(state.visit!=='beat'||state.t-lastBeat<.145)return
 if(state.t-lastBeat>1.45||recording.length>=8)recording=[]
 lastBeat=state.t
 const beat=state.t
 recording.push(beat)
 state.rhythm=recording.map(t=>t-recording[0])
 echoes=state.rhythm.map(x=>beat+1.45+x)
 music.cue('beat');state.beats.push([beat,1])
 $('lead').textContent='听，它在学你的节拍'
 $('guide').textContent='停一下，听蓝色的回声。再敲可以重新教它。'
}
function answerBeat(){
 const n=state.t
 if(state.visit!=='beat'||mode!=='visit')echoes=[]
 while(echoes.length&&echoes[0]<=n){
   echoes.shift();state.beats.push([n,-1]);music.cue('beatBack')
 }
 state.beats=state.beats.filter(([s])=>n-s<2.1&&n>=s)
 state.energy=state.beats.reduce((v,[s,c])=>v+c*Math.exp(-5.1*(n-s)),0)
}
function noteAt(x){
 if(state.t-state.wave<.38)return
 state.wave=state.t;state.waveNote=Math.min(7,Math.floor(clamp(x)*8))
 music.cue('wave',state.waveNote)
}
function lightHome(x,y,center=false){
 const where=plant(x,y,center)
 if(!where){toast('在蓝色星球上轻点一下');return}
 music.cue('pin',Math.abs(Math.round(where.lon/24)))
 prompt('你留下的灯亮了',where.text+'　·　可以重新选一处','向深空出发','找到这盏灯')
}
function label(key,on,msg,shortcut){
 let b=$(key);b.classList.toggle('off',on)
 b.setAttribute('aria-label',msg);b.title=msg+(shortcut?'（'+shortcut+'）':'')
}
function toast(s){
 $('notice').textContent=s;$('notice').hidden=false
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,2450)
}
function read(){
 const s=state.time
 const e=textOn&&(mode==='play'||mode==='still')&&titles.find(x=>s>=x[0]&&s<x[1])
 $('line').hidden=!e
 if(e){
  const [a,b,era,copy]=e,words=state.ink&&a===108.6?'「你好，'+state.ink.name+'。」':copy,f=bell(a,a+.96,b-1.1,b,s)
  $('line').style.opacity=f
  $('line').style.filter='blur('+((1-f)*3)+'px)'
  if($('words').textContent!==words){$('era').textContent=a===108.6&&state.ink?'2022 · ChatGPT':era;$('words').textContent=words}
 }
 let detour=mode==='play'&&invitations.find(([a,b])=>s>=a&&s<b)
 if(featured!==detour){
   featured=detour;$('detour').hidden=!detour
   if(detour)$('detour').lastElementChild.textContent=rendezvous?'即将驻足 · 取消':detour[3]
 }
}
function tools(ms=2250){
 hideAt=performance.now()+ms;body.classList.remove('immersed','admire')
}
function prompt(title,guide,go,extra){
 $('lead').textContent=title;$('guide').textContent=guide
 $('depart').firstElementChild.textContent=go||'继续远航'
 $('act').hidden=!extra;$('act').textContent=extra||''
}
function useName(){
 preview=sign($('guest').value)
 state.signed=state.t
 $('act').hidden=!preview
}
function confirmName(anonymous=false){
 if(mode!=='name')return
 const person=anonymous?null:sign($('guest').value)
 if(!person&&!anonymous){
   $('guest').focus()
   toast('请先填写名字，或选择匿名启程')
   return
 }
 clearTimeout(noticeTimer);$('notice').hidden=true
 state.ink=person;preview=null
 $('guest').value=''
 begin(at)
 if(person)music.theme(person.pitches,'ink')
}
function change(m){
 if(mode!==m){
  if(document.activeElement?.matches('button,input'))document.activeElement.blur()
  if(mode==='write')paperChat.exit()
  fingers.clear();initialTouch=false
  $('depart').disabled=false
 }
 mode=m;body.dataset.scene=m
 for(const [id,place] of Object.entries({front:'home',loader:'load',fork:'second',ending:'end',writer:'write',calling:'name',rest:'play'}))$(id).hidden=place!==m
 $('ink').hidden=m!=='name'&&!(m==='play'&&state.time>=60&&state.time<62.65&&state.ink)
 $('visit').hidden=!['visit','name','write'].includes(m)
 $('atlas').hidden=$('screen').hidden=['load','still'].includes(m)
 $('act').disabled=false
 if(m==='name'){
   prompt('初次见面','名字会变成一串音符，随你走完整段航程。','确认并启程','听听名字')
   $('guest').value=state.ink?.name||''
   useName()
 }
 if(m==='write'){
   prompt('和 AI 一起写信','','寄往星海','看全文')
   paperChat.enter()
 }
 if(m==='end'){
  $('last').textContent='「'+(state.ink?state.ink.name+'，':'')+(route>0?'听见了。':'原来你也在听。')+'」'
  $('echo').textContent=state.message?.draft||''
  $('other').textContent=route>0?'回去聆听':'回去送出鲸歌'
 }
 tools(m==='play'?1060:2700);read()
}
function begin(s){
 state.visit='';state.aim.set(0,0);at=state.time=s;state.branch=route
 if(s<117)state.page=null
 state.charge=s>=60?1:0
 until=rendezvous?.[1]||STOPS.find(x=>x>s)||END
 change('play');music.run(s,until,route)
}
function fresh(){
 state.wave=-99;state.energy=0;chargeAt=-1
 state.look.set(0,0);state.aim.set(0,0);state.gesture.set(0,0)
 state.zoom=zoom=yaw=tilt=0;state.hearth=0;state.sonar=-9;state.beats=[];echoes=[];recording=[];lastBeat=-9
}
function start(){
 music.unlock();fresh();route=0
 state.t=0;state.ink=state.message=null;rendezvous=null
 state.page=state.home=null;state.rhythm=[];state.globe=1.93;state.latitude=.49
 begin(0)
 if(!music.available())toast('未能解码配乐，当前为静音模式')
}
function arrive(s,spot=''){
 at=state.time=s;state.aim.set(0,0);state.visit=spot
 state.charge=s>60?1:0
 music.clear()
 if(s===END){change('end');return}
 if(s===228&&!spot){route=state.branch=0;change('second')}
 else if(s===60&&(!spot||spot==='ink'))change('name')
 else if(s===117&&(!spot||spot==='letter'))change('write')
 else{
   change('visit')
   const port=ports.find(v=>v[1]===s)
   state.visit=spot||port?.[0]||'free'
   const hint=matchMedia('(pointer:coarse)').matches?'双指缩放':'滚轮缩放'
   if(state.visit==='beat'){
     prompt('教它听心跳','轻敲画面几次，停下等它回应。','记住节拍','敲一下')
   }else if(state.visit==='earth'){
     prompt('在地球上留一盏灯','拖动地球，轻点你想念的地方。','向深空出发',state.home?'找到这盏灯':'点亮中央')
   }else if(state.visit==='shore'){
     prompt('潮汐天文台','在不同位置轻点。听远方用光和潮声回答。','去收信','听一声潮汐')
   }else if(state.visit==='galaxy'){
     prompt('群星同游','拖动转身 · '+hint+' · 轻触星群','回到起点','听它唱歌')
   }else if(state.visit==='pod'){
     prompt('与鲸同游','拖动环游 · '+hint+' · 轻触海水呼唤鲸群','浮上海面','呼唤鲸群')
   }else if(state.visit==='dawn'){
     state.dawn=hour=.74;state.hearth=1
     prompt('万家灯火','左右拖动，把城市从夜晚带到黎明。','升向云端','入夜')
   }else if(state.visit==='dock'){
     prompt('停靠轨道站','拖动环绕飞船 · '+hint,'展开光帆','回到原位')
   }else if(state.visit==='letters'){
     prompt('你的信也在这里','拖动环顾 · '+hint,'飞向银河','重新选信')
   }else prompt(port?.[2]||'驻足','拖动画面环顾 · '+hint,'继续远航','回到原位')
 }
 music.breathe(mode,state.visit)
}
function depart(){
 if(mode==='write'&&!paperChat.ready)return
 if(mode==='name')return confirmName()
 if(!['visit','name','write'].includes(mode))return
 const prev=mode
 begin(at)
 if(prev==='write')music.cue('send')
}
function call(){
 if(state.t-state.sonar<4.5)return
 state.sonar=state.t;music.theme(state.ink?.pitches,state.visit)
}
function otherAction(){
 if(mode==='write')paperChat.next()
 else if(mode==='name'&&preview)music.theme(preview.pitches,'ink')
 else if(state.visit==='beat')tap()
 else if(state.visit==='earth'){
   if(state.home){state.home.when=state.t;state.globe=state.home.lon*Math.PI/180;state.latitude=state.home.lat*Math.PI/180;music.cue('pin',3)}
   else lightHome(0,0,true)
 }else if(state.visit==='shore')noteAt(.5)
 else if(state.visit==='pod'||state.visit==='galaxy')call()
 else if(state.visit==='dawn'){
   hour=hour>.5?0:1;setDawn();music.cue('flare',hour?6:2)
 }else if(state.visit==='letters')go('letter')
 else{tilt=yaw=zoom=0;state.aim.set(0,0)}
}
function setDawn(){ $('act').textContent=hour>.5?'入夜':'日出' }
function choose(b){
 route=b;begin(228);music.cue(b===1?'light':'pin',0)
}
function go(name){
 closeMap(false);music.unlock();fresh()
 let [,s]=ports.find(v=>v[0]===name)
 if(s>228){route=route||1}
 else route=0
 state.branch=route;state.t=s;rendezvous=null
 if(s<117)state.page=null
 arrive(s,name==='signal'?'':name)
}
function openMap(){
 returning=mode==='play'
 if(returning)arrive(state.time,'free')
 tools();chart.showModal()
}
function closeMap(returnHome=true){
 if(chart.open)chart.close()
 if(returnHome&&returning)begin(at)
 returning=false
}
function map(){
 let d='',orbits=''
 for(const [id,t,title,tag,x,y] of ports){
  const b=document.createElement('button')
  b.id='to-'+id;b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%')
  b.innerHTML='<i></i>'+title+'<small>'+tag+'</small>'
  b.onclick=()=>go(id)
  $('destinations').appendChild(b)
  d+=(d?'L':'M')+x*10+' '+y*5
  if(x%3===0||x===43)orbits+='<ellipse cx="'+x*10+'" cy="'+y*5+'" rx="83" ry="58" transform="rotate(-32 '+x*10+' '+y*5+')"/>'
 }
 $('orbits').innerHTML=orbits;$('thread').setAttribute('d',d)
 $('chart').onclick=openMap
 $('closeChart').onclick=()=>closeMap()
 chart.oncancel=e=>{e.preventDefault();closeMap()}
 $('rest').onclick=()=>{if(mode==='play')arrive(state.time,'free')}
 $('detour').onclick=()=>{
   if(mode!=='play'||!featured)return
   rendezvous=rendezvous?null:ports.find(v=>v[0]===featured[2])
   until=rendezvous?.[1]||STOPS.find(x=>x>state.time)||END
   $('detour').lastElementChild.textContent=rendezvous?'即将驻足 · 取消':featured[3]
   music.coast(until)
 }
}
function steer(dx,dy){
 if(state.visit==='earth'){
   state.globe-=dx*3.78;state.latitude=clamp(state.latitude+dy*2.4,-1.52,1.52)
 }else if(state.visit==='dawn'){
   hour=clamp(hour+dx*1.45);setDawn()
   state.aim.y=clamp(state.aim.y+dy*.56,-.24,.24)
 }else if(['dock','pod','galaxy'].includes(state.visit)){
   yaw-=dx*5.37;tilt=clamp(tilt+dy*2.17,-.97,.97)
 }else{
   let k=mode==='play'?.177:.63
   state.aim.set(clamp(state.aim.x-dx*1.19,-k,k),clamp(state.aim.y+dy*.85,-.66*k,.66*k))
 }
}
function controls(){
 map()
 $('start').onclick=$('again').onclick=start
 $('depart').onclick=depart;$('act').onclick=otherAction
 $('guest').oninput=$('guest').onchange=useName
 $('guest').oncompositionend=useName
 $('calling').onsubmit=e=>{e.preventDefault();confirmName()}
 $('anonymous').onclick=()=>confirmName(true)
 $('send').onclick=()=>choose(1)
 $('listen').onclick=()=>choose(-1)
 $('other').onclick=()=>{state.t=228;fresh();choose(-route)}
 $('text').onclick=()=>{textOn=!textOn;label('text',!textOn,textOn?'隐藏字幕':'显示字幕','C');read()}
 $('audio').onclick=()=>{music.unlock();muted=music.toggle();label('audio',muted,muted?'打开声音':'静音','M')}
 $('full').hidden=!document.fullscreenEnabled
 $('full').onclick=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen({navigationUI:'hide'})
  }catch{toast('请使用浏览器的全屏功能')}
 }
 document.addEventListener('fullscreenchange',()=>label('full',!!document.fullscreenElement,document.fullscreenElement?'退出全屏':'全屏','F'))
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||chart.open)return
  tools()
  if(!['name','visit','play'].includes(mode))return
  canvas.setPointerCapture(e.pointerId)
  if(mode==='name')return
  if(state.visit==='beat'){tap();return}
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,dist:0})
  initialTouch=fingers.size===1
 })
 window.addEventListener('pointermove',e=>{
   if(mode==='play'||mode==='visit')tools()
   if(mode==='name')return
   const f=fingers.get(e.pointerId)
   if(!f)return
   const dx=e.clientX-f.x,dy=e.clientY-f.y
   f.dist+=Math.hypot(dx,dy)
   if(fingers.size>1&&mode==='visit'){
    const h=[...fingers.values()].find(h=>h!==f)
    const old=Math.hypot(f.x-h.x,f.y-h.y)
    const val=Math.hypot(e.clientX-h.x,e.clientY-h.y)
    zoom=clamp(zoom+(val-old)/innerHeight*3,-.72,1.55)
   }else if(mode==='visit'||!state.slow)steer(dx/innerWidth,dy/innerHeight)
   f.x=e.clientX;f.y=e.clientY
 })
 function release(e){
   if(mode==='name')return
   const f=fingers.get(e.pointerId)
   if(!f)return
   if(initialTouch&&f.dist<9&&e.type==='pointerup'){
    if(state.visit==='pod'||state.visit==='galaxy')call()
    if(state.visit==='earth')lightHome(e.clientX,e.clientY)
    if(state.visit==='shore')noteAt(e.clientX/innerWidth)
   }
   fingers.delete(e.pointerId)
   if(mode==='play')state.aim.set(0,0)
 }
 for(let key of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(key,release)
 canvas.addEventListener('wheel',e=>{
   if(mode!=='visit'||e.ctrlKey||chart.open)return
   e.preventDefault();zoom=clamp(zoom-e.deltaY*.00185,-.72,1.55)
 },{passive:false})
 window.addEventListener('blur',()=>{fingers.clear();if(mode==='play')state.aim.set(0,0)})
 document.addEventListener('visibilitychange',()=>{
   last=0
   if(document.hidden){
     if(mode==='play')arrive(state.time,'free')
     music.clear()
   }else if(mode!=='home'&&mode!=='end'&&mode!=='load')music.breathe(mode,state.visit)
 })
 window.addEventListener('resize',()=>{if(film)resize()})
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||mode==='load'||mode==='still')return
  const key=e.code
  if(key==='Tab'){tools(4200);return}
  if(mode==='visit')tools()
  if(e.target.tagName==='INPUT'){if(key==='Escape')e.target.blur();return}
  if(chart.open){if(key==='KeyG')closeMap();return}
  if(key.startsWith('Arrow')&&mode==='visit'){
    e.preventDefault();steer(key==='ArrowLeft'?-.059:key==='ArrowRight'?.059:0,key==='ArrowUp'?-.062:key==='ArrowDown'?.062:0)
    return
  }
  if(e.repeat)return
  if(key==='KeyG'){openMap();return}
  if(key==='KeyM')$('audio').click()
  if(key==='KeyC')$('text').click()
  if(key==='KeyF')$('full').click()
  if(key==='Space'||key==='Enter'){
   if(e.target.matches('button:focus-visible'))return
   e.preventDefault()
   if(mode==='home'||mode==='end')start()
   else if(mode==='play')arrive(state.time,'free')
   else if(mode==='second')$('send').focus()
   else depart()
   return
  }
  if(mode==='second'){
    if(key==='Digit1')choose(1)
    if(key==='Digit2')choose(-1)
    if(key==='ArrowLeft')$('send').focus()
    if(key==='ArrowRight')$('listen').focus()
  }else if(mode==='visit'){
    if(key==='KeyR')otherAction()
    if(state.visit==='shore'&&/^Digit[1-8]$/.test(key))noteAt((Number(key.at(-1))-.5)/8)
    if(key==='Equal'||key==='Minus')zoom=clamp(zoom+(key==='Equal'?.23:-.23),-.72,1.55)
  }
 })
}
function draw(now){
 const delta=last?Math.max(0,(now-last)/1000):.016
 last=now
 if(document.hidden||mode==='still'){requestAnimationFrame(draw);return}
 const dt=Math.min(.144,delta),ease=1-Math.exp(-dt*5)
 if(mode==='play'){
  state.time=music.time()
  state.t+=state.time-at;at=state.time
  if(state.time>=until-.00001){
    rendezvous=null;arrive(until)
  }
  if(mode==='play'&&now>=hideAt&&!body.classList.contains('immersed')&&!document.querySelector('nav :focus-visible'))body.classList.add('immersed')
  if(delta<.5&&delta>0){
    frames++;played+=delta;maxGap=Math.max(maxGap,delta)
    if(delta>.1)over100++
    film.monitor(delta)
  }
  read()
 }else state.t+=dt
 if(mode==='play'){
  yaw*=1-ease*.41;tilt*=1-ease*.41;zoom*=1-ease*.43
  state.hearth=mix(state.hearth,0,ease*.24)
 }
 if(mode==='visit'&&now>=hideAt+4850&&!chart.open&&!document.querySelector('button:focus-visible'))body.classList.add('admire')
 state.dawn=mix(state.dawn,hour,ease*.61)
 state.gesture.x=mix(state.gesture.x,yaw,ease)
 state.gesture.y=mix(state.gesture.y,tilt,ease)
 state.zoom=mix(state.zoom,zoom,ease)
 if(!$('ink').hidden){
   if(state.time>=62.65)$('ink').hidden=true
   else renderName(mode==='name'?preview:state.ink)
 }
 if(!chart.open&&mode==='write')paperChat.tick()
 if(!chart.open)answerBeat()
 if(mode==='play'){
   for(let cue of [320.5])if(state.ink&&at>=cue&&at<cue+3&&chargeAt!==cue){
     chargeAt=cue;music.theme(state.ink?.pitches,'reply',state.rhythm)
   }
 }else chargeAt=-1
 state.look.lerp(state.aim,ease)
 fx.rest.value=mix(fx.rest.value,mode==='name'?.32:mode==='second'?.21:mode==='end'?.27:0,ease)
 film.render()
 requestAnimationFrame(draw)
}
async function boot(){
 try{
  await Promise.all([assets(),music.ready])
 }catch(e){
  console.error(e)
  window.failShow('场景或配乐未能完整载入，请检查网络后重新连接。')
  return
 }
 resize();film=movie(marks,factory,overture)
 state.time=-1
 await film.prime((n,t)=>{document.querySelector('#loader span').textContent='正在准备画面　'+Math.round(100*(n+1)/t)+'%'})
 film.render()
 controls();change('home')
 window.tide={ready:true,stats:()=>({mode,place:state.visit,story:state.time,branch:state.branch,ink:!!state.ink,pinned:!!state.home,printed:!!state.page,beats:state.rhythm.length,wave:state.wave,written:!!state.message,echo:state.sonar,dawn:state.dawn,yaw:state.gesture.x,zoom:state.zoom,quality:state.quality,screen:[state.width,state.height],fps:Math.round(frames/(played||1)),maxGap,over100,...renderer.info.memory,...music.stats()})}
 if(REVIEW)window.tide.seek=(s,b=1)=>{
   music.clear();change('still');fresh()
   state.t=state.time=s;state.branch=b;state.charge=s>60?1:0;fx.rest.value=0
   read();film.render()
 }
 requestAnimationFrame(draw)
}
boot().catch(e=>{console.error(e);window.failShow()})

