(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const groups=[
 ['行程',{schedule:'时间轴',review:'总览'}],
 ['探索',{day1:'长城',day2:'滑雪',day3:'故宫',photo:'摄影',food:'美食'}],
 ['出行',{transport:'交通',rail:'铁路',stay:'住宿',reserve:'票务'}],
 ['账本',{wallet:'总览',ledger:'记账',budget:'预算'}],
 ['准备',{check:'待办',gear:'行李',risk:'天气应变'}]]
const shots={'photo-day1':'长城','photo-day2':'南山','photo-day3':'古建','photo-gear':'设备','photo-presets':'调色','photo-cold':'低温',photolab:'预设实验室'}
const today=Number(new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'}).replaceAll('-',''))
let day=today>=20261217&&today<=20261220?today-20261217:0
const wide=matchMedia('(min-width:960px)')
const links=(map,sel)=>Object.entries(map).map(([k,v])=>'<a href="#'+k+'" '+(k===sel?'aria-current="page"':'')+'>'+v+'</a>').join('')
q('#photo h2').insertAdjacentHTML('afterend','<div id="shots"></div>')
q('#schedule .intro').insertAdjacentHTML('beforeend','　<a href="#review">总览 ›</a>')
const labels=['12.17 慕田峪','12.18 南山','12.19 故宫','12.20 胡同']
function meals(date){
 all('#mealTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===date)))
 all('.meal').forEach(x=>x.hidden=date!==4&&Number(x.dataset.day)!==date)
}
q('#mealTabs').addEventListener('click',e=>{
 if(e.target.matches('button'))meals(Number(e.target.dataset.date))
})
const icons=[
'M5 5h11a3 3 0 0 1 0 6H8a4 4 0 0 0 0 8h11M3 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5Z',
'M5 15V6Q5 3 9 3h6q4 0 4 3v9q0 3-3 3H8q-3 0-3-3ZM5 11h14M9 14h.2M15 14h.2M8 18l-3 3M16 18l3 3',
'M5 7l12-4v4M21 12V9q0-2-2-2H5a2 2 0 0 0-2 2v9q0 2 2 2h14q2 0 2-2v-2h-5a2 2 0 0 1 0-4Z',
'M8 5H5v16h14V5h-3M9 3h6v4H9ZM8 13l3 3 5-5']
const silhouettes=[
'M0 98L42 72V52h-4l16-8 16 8h-4v13l45-23V27h-3l13-7 13 7h-3v17l30 14v42H0',
'M0 98l42-48 9 7 33-42 38 44 15-14 23 29v26H0',
'M0 100V85h29V64l-9-5q31 0 62-24l3-10 3 10q31 24 62 24l-9 5v21h19v15Z',
'M0 100V76l36-20 38 20v-9h14V47l-9-4q27 0 38-18 12 18 38 18l-9 4v31h14v22Z']
all('#schedule section>div:first-child').forEach((el,i)=>{
 el.classList.add('scene')
 el.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" viewBox="0 0 160 100" preserveAspectRatio="none"><circle cx="65" cy="32" r="17" fill="#e78357"/><path fill="#abc4bd" d="M0 93L50 55l27 10 60-48 23 19v64H0"/><path fill="#548782" d="${silhouettes[i]}"/><path fill="#245453" d="M0 100Q60 66 89 78T160 59V100Z"/><path stroke="#fff5de" fill="none" stroke-width="2" d="${['M7 97L54 72 120 45 160 64M51 56v6m6-6v6m62-32v6','M61 45l23-30 20 24-19-11-7 10-1-6Z','M20 59Q54 62 85 36Q114 61 150 59M44 67h82','M79 43q27 0 38-18 12 18 38 18M4 88h74m-60 6h70'][i]}"/></svg>`)
 el.after(el.querySelector('p'))
})
const back=q('.brand a'), city=back.getAttribute('href')
const transport=q('#transport')
const title=transport.querySelector('h2')
const [limits,pickup,routes,returns]=transport.querySelectorAll(':scope > details')
const legs=routes.querySelectorAll('article')
const focus=document.createElement('div')
focus.id='driveFocus'
title.after(focus)
const full=document.createElement('details')
full.innerHTML='<summary>完整自驾攻略 · 取还车、路线、用油与费用</summary>'
q('#switcher').after(full)
while(full.nextSibling)full.append(full.nextSibling)
limits.open=false
const driveDays=[
 {pick:'北京站取车',wall:'慕田峪停车',stay:'下山回怀柔'},
 {ski:'南山滑雪场停车',city:'返京与过夜停车'},
 {return:'北京站还车'},
 {south:'打车去北京南站'}]
const transportIndex=`
<article><h3>租车自驾</h3><p>一嗨 CT5 · 北京站同店取还</p>
<a href="#transport-pick">17 日　北京站取车 ›</a>
<a href="#transport-wall">17 日　慕田峪停车 ›</a>
<a href="#transport-stay">17 日　下山回怀柔 ›</a>
<a href="#transport-ski">18 日　南山停车 ›</a>
<a href="#transport-city">18 日　返京与过夜停车 ›</a>
<a href="#transport-return">19 日　北京站还车 · 方案与交车 ›</a>
<a href="#transport-cost">比较两种还车费用 ›</a></article>
<article><h3>打车与市内接驳</h3>
<a href="#transport-taxi">提前还车、故宫与市区接驳 ›</a>
<a href="#transport-south">20 日　酒店 → 北京南站 ›</a></article>
<article><h3>公共交通与步行</h3><a href="#transport-transit">地铁、公交备选与步行衔接 ›</a><a href="#day1">慕田峪景区摆渡与缆车 ›</a></article>
<a class="jump" href="#rail">查看往返铁路 D8 / G17 ›</a>`
let driveDay
function drive(key){
 const suffix=key.slice('transport-'.length)
 driveDay=driveDays.findIndex(options=>Object.hasOwn(options,suffix))
 const options=driveDays[driveDay]||{}
 const leg=suffix
 full.open=false
 const rental=driveDay>=0&&driveDay<3||leg==='cost'
 full.hidden=!rental
 q('#switcher').hidden=!rental
 q('#carQuote').open=leg==='cost'
 q('#switcher').querySelector('summary').textContent=leg==='cost'?'两种方案费用':'比较两种方案费用'
 title.textContent='交通总览'
 focus.innerHTML='<a class="jump" href="#transport">‹ 全部交通</a>'
 if(driveDay<0){
  if(leg==='cost')title.textContent='自驾费用试算'
  else if(leg==='taxi'){
   title.textContent='打车与接驳'
   focus.insertAdjacentHTML('beforeend','<article><h3>18 日 · 提前还车时</h3>仅在北京站实际办完还车后，带行李打车到王府井漫心府。<br><a href="#transport-city">确认返京方案 ›</a></article><article><h3>19 日 · 午门与晚餐</h3>按订单早还时，从北京站出发。前晚已还车时，从酒店出发。下车后预留步行和安检时间。颐和园备选路线与牛街晚餐按当日安排衔接。<br><a href="#day3">故宫路线 ›</a>　<a href="#stay">酒店地址 ›</a></article>')
  }else if(leg==='transit'){
   title.textContent='公共交通与步行'
   focus.insertAdjacentHTML('beforeend','<article><h3>19 日 · 市区备选</h3>故宫、景山和牛街之间可对比步行、地铁及公交。具体线路未定，按实际出发地和开放入口查导航。<br><a href="#day3">查看当天路线 ›</a></article><article><h3>20 日 · 胡同散步</h3>鼓楼 → 烟袋斜街 → 银锭桥 → 什刹海，或改去恭王府。回酒店取箱后，原计划打车去北京南站。<br><a href="#transport-south">返程接驳 ›</a></article>')
  }else focus.innerHTML=transportIndex
  return
 }
 title.textContent=labels[driveDay].split(' ')[0]+' · '+options[leg]
 const menu=document.createElement('div')
 if(Object.keys(options).length>1){
  menu.innerHTML=links(Object.fromEntries(Object.entries(options).map(([k,v])=>['transport-'+k,v])),'transport-'+leg)
  focus.append(menu)
 }
 const add=node=>focus.append(node.cloneNode(true))
 const note=text=>{const p=document.createElement('p');p.textContent=text;focus.append(p)}

 if(leg==='pick'){
  add(limits.querySelector('p'))
  pickup.querySelectorAll('p').forEach(add)
 }else if(leg==='south'){
  note('11:00 前回酒店取行李，打车去北京南站。目标 12:00 到站，遇拥堵提前出发。')
  note('12:00–12:40 安检、午餐、候车。13:00 乘 G17 返回上海站。')
  focus.insertAdjacentHTML('beforeend','<a class="jump" href="#rail-return">查看返程车次 ›</a>')
 }else if(leg==='return'){
  focus.insertAdjacentHTML('beforeend','<p class="driveStatus"></p>')
  add(returns.querySelector('p:last-of-type'))
 }else{
  add(legs[{wall:0,stay:1,ski:2,city:3}[leg]])
  if(leg==='city'){
   note('周五返城先核对尾号 4、9 限行和实时路况。')
   focus.insertAdjacentHTML('beforeend','<p class="driveStatus"></p>')
  }
 }
 updateDrive()
}
function updateDrive(){
 const status=focus.querySelector('.driveStatus')
 if(status)status.textContent=q(driveDay===1?'#evening':'#morning').textContent
}
q('#switcher select').addEventListener('change',()=>queueMicrotask(updateDrive))
const folio=new URLSearchParams(location.search).get('view')!=='classic'
const names=['初见长城','雪野自由','紫禁冬日','胡同慢游']
const stops=[
 ['抵京 · 取车','前往慕田峪','登上长城','午餐与徒步','回到缆车上站','日落候选','下山取行李','晚餐与入住'],
 ['早餐与退房','前往南山','入场准备','单板热身','后刃与制动','基础练习','午餐与休息','下午练习','雪场合影','退还装备','返回市区','王府井入住','铜锅晚餐','可选 · MO Bar'],
 ['出发前安排','故宫中轴线','内廷与珍宝馆','景山远眺','牛街晚餐'],
 ['收拾行李','什刹海散步','退房取箱','前往北京南站','进站候车','G17 回上海']]
const dates=q('#dates')
if(folio){
 document.body.classList.add('folio')
 q('.brand b').textContent='北京冬日'
 document.title=(document.title.includes('测试')?'测试 · ':'')+'北京冬日 · 12月17日至20日'
 dates.setAttribute('aria-label','切换行程日期')
 all('#dates a').forEach((a,i)=>{
  a.innerHTML='<b>'+(17+i)+'</b>'+' 周'+'四五六日'[i]
  a.setAttribute('aria-label','12月'+(17+i)+'日 '+labels[i].split(' ')[1]+' 周'+'四五六日'[i])
 })
 const intro=q('.intro')
 intro.querySelector('summary').innerHTML='出行速查<span>车票 · 租车 · 预约 · 总览</span>'
 all('#schedule section').forEach((section,i)=>{
  const hero=section.querySelector('.scene')
  const route=hero.querySelector('h2').textContent
  hero.innerHTML='<small>DAY 0'+(i+1)+'</small><h2>'+names[i]+'</h2><span>'+route+'</span>'
  hero.style.setProperty('--art',i===0?'url(ridge.svg)':'url(winter'+i+'.svg)')
  section.querySelectorAll('li').forEach((li,j)=>{
   const h=document.createElement('h3')
   h.textContent=stops[i][j]
   li.querySelector('div').prepend(h)
   const t=li.querySelector('time')
   const start=t.textContent.match(/^\d\d:\d\d/)
   if(start&&!t.children.length){
    const end=t.textContent.slice(5).replace(/^[– ]/,'')
    t.innerHTML=start[0]+(end?'<small>'+end+'</small>':'')
   }
  })
 })
 const bar=document.createElement('div')
 bar.id='dayAction'
 bar.innerHTML='<button type="button"></button>'
 bar.append(intro)
 q('#d0 .scene').after(bar)
 bar.querySelector('button').onclick=()=>{
  const item=q('#schedule section:not([hidden]) li.focusStop')
  if(item)item.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
}
function spotlight(){
 if(!folio)return
 const section=q('#d'+day),bar=q('#dayAction')
 if(bar.parentNode!==section){q('.intro').open=false;section.querySelector('.scene').after(bar)}
 const list=[...section.querySelectorAll('li')]
 const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format()
 const when=q('#when')
 if(when&&when.textContent.includes('–')&&!when.children.length){
  const [from,to]=when.textContent.split('–')
  when.innerHTML=from+'<small>'+to+'</small>'
 }
 const onDay=now.startsWith('2026-12-'+(17+day))
 let index=0,label='首站'
 if(onDay){
  const clock=now.slice(-5)
  index=list.findIndex(li=>{
   const start=li.querySelector('time').textContent.slice(0,5)
   return /^\d\d:\d\d$/.test(start)&&start>=clock
  })
  label='下个时间点'
  if(index<0){index=list.length-1;label='末站'}
 }
 list.forEach((li,j)=>li.classList.toggle('focusStop',j===index))
 const time=list[index].querySelector('time').textContent.slice(0,5)
 bar.querySelector('button').textContent=label+'  '+time+'  ↓'
}
if(folio){
 setInterval(spotlight,30000)
 document.addEventListener('visibilitychange',spotlight)
 document.addEventListener('change',()=>queueMicrotask(spotlight))
}

function arrangeGuide(){
 const rail=q('#rail')
 const backup=document.createElement('details')
 backup.innerHTML='<summary>参考票价与备选车次</summary>'
 backup.append(rail.querySelector('.panel'),rail.querySelector('table'),rail.querySelector(':scope > p'))
 rail.append(backup)
 rail.querySelector('h2').textContent='往返车票'
 for(const [id,date,from,to,tip] of [
  ['D8','12.16 → 17','19:08 上海站','07:17 北京站','次日到达 · 建议 18:15 到上海站'],
  ['G17','12.20','13:00 北京南站','17:35 上海站','建议 12:00 到北京南站']]){
  backup.insertAdjacentHTML('beforebegin','<article class="ticket" id="ticket'+id+'"><small>'+date+'　·　已购</small><h3>'+id+'</h3><div>'+from+'<span>→</span>'+to+'</div><p>'+tip+'</p></article>')
 }
 backup.insertAdjacentHTML('beforebegin','<a class="jump" href="https://www.12306.cn/">12306 核对席位与订单 ↗</a>')
 q('#stay h2').textContent='三晚住宿'
 all('#stay article').forEach(card=>{
  const [date,name]=card.firstChild.textContent.split('　')
  card.firstChild.remove()
  card.querySelector('br').remove()
  card.insertAdjacentHTML('afterbegin','<small>'+date+'　·　已订</small><h3>'+name+'</h3>')
 })
 q('#stay').insertAdjacentHTML('beforeend','<p>两家酒店房型及含税总价待核。</p>')

 q('#day2 h2').textContent='南山单板'
 q('#day2 .warn').insertAdjacentHTML('beforebegin','<p class="statusNote">雪票未购　<a href="#reserve">查看预约 ›</a></p>')
 all('#day1 h3,#day3 h3').forEach(el=>{
  if(el.firstChild.nodeType===3)el.firstChild.data=el.firstChild.data.replace(/^\d\d /,'')
 })
 q('#primary').setAttribute('aria-label','主要功能')
 q('#secondary').setAttribute('aria-label','专题')
}
function syncGuide(current,day,nested,group){
 const guide=['day1','day2','day3','photo','food','rail','stay','transport','reserve','wallet','ledger','budget','check','gear','risk'].includes(current)
 document.body.classList.toggle('guide',guide)
 q('.brand b').textContent=nested&&guide?groups[group][0]:'北京冬日'
 if(nested&&guide){
  back.textContent='‹ '+labels[day].split(' ')[0]+' 行程'
  q('.brand span').textContent='北京冬日'
 }
 const brand=q('.brand'),tabs=q('#secondary')
 const compact=nested&&guide
 brand.classList.toggle('compact',compact)
 if(compact){
  back.textContent='‹ 行程'
  back.setAttribute('aria-label','返回 '+labels[day]+' 行程')
  back.dataset.date=labels[day].split(' ')[0]
  tabs.setAttribute('aria-label',groups[group][0])
  if(tabs.parentElement!==brand)brand.append(tabs)
 }else{
  back.removeAttribute('aria-label')
  tabs.setAttribute('aria-label','专题')
  if(tabs.parentElement===brand)q('.bar').after(tabs)
 }
 const rail=q('#rail')
 const train=q(day===3||location.hash.endsWith('rail-return')?'#ticketG17':'#ticketD8')
 if(rail.querySelector('article')!==train)rail.querySelector('h2').after(train)
 const hotels=all('#stay article')
 if((day===0)!==hotels[0].textContent.includes('怀柔'))hotels[0].before(hotels[1])
 if(current==='photo'){
  const menu=q('#shots')
  window.requestAnimationFrame?.( ()=>{
   const active=menu.querySelector('[aria-current]')
   if(active)menu.scrollLeft=active.offsetLeft-(menu.clientWidth-active.offsetWidth)/2
  })
 }
}
if(folio)arrangeGuide()

function draw(){
 const m=location.hash.match(/^#d([0-3])(?:-([\w-]+))?$/)
 if(m)day=+m[1]
 let key=m?m[2]||'schedule':location.hash.slice(1)||'schedule'
 const shot=Object.hasOwn(shots,key)
 let part=shot?'photo':key
 if(part==='rail-return')part='rail'
 if(part.startsWith('reserve-'))part='reserve'
 if(part.startsWith('transport-'))part='transport'
 if(part==='transport')drive(key)
 let group=groups.findIndex(([,map])=>Object.hasOwn(map,part))
 if(group<0){group=0;part='schedule'}
 const selected=part==='schedule'
 const current=selected&&wide.matches?['day1','day2','day3','rail'][day]:part
 const side=groups.find(([,map])=>Object.hasOwn(map,current))||groups[0]
 const homeKeys=['schedule',['day1','day2','day3','food'][day],'transport','wallet','check']
 q('#primary').innerHTML=links(Object.fromEntries(groups.map(([label],i)=>[homeKeys[i],label])),homeKeys[group])
 all('#primary a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[i]}"/></svg>`))
 const nested=!wide.matches&&!selected
 back.href=nested?'#schedule':city
 back.textContent=nested?'‹ 行程':'‹ 北京'
 q('.brand span').textContent=nested?labels[day].split(' ')[0]:'12.17 — 20'
 q('#secondary').innerHTML=links(side[1],current)
 q('#group').textContent=side[0]
 q('#shots').innerHTML=links({photo:'概览',...shots},key)
 all('#photo>article').forEach(x=>x.hidden=x.id!==key)
 all('#photo>table,#photo>p').forEach(x=>x.hidden=shot)
 meals(day)
 q('.stream').hidden=!selected&&!wide.matches
 q('.bar a').textContent='‹ 返回 '+labels[day].split(' ')[0]+' 行程'
 q('.bar a').hidden=selected
 all('#schedule section').forEach((x,i)=>x.hidden=i!==day)
 all('#dates a').forEach((x,i)=>i===day?x.setAttribute('aria-current','date'):x.removeAttribute('aria-current'))
 all('#detail>section').forEach(x=>x.hidden=x.id!==current)
 document.body.classList.toggle('reading',!selected)
 spotlight()
 if(folio)syncGuide(current,day,nested,group)
 dates.dataset.day=day
 document.dispatchEvent(new CustomEvent('prepDay',{detail:{day,current,key}}))
 q('#detail').scrollTop=0
 if(current==='ledger')document.dispatchEvent(new CustomEvent('bookDay',{detail:day}))
}
let saved=0
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 let target=a.hash.slice(1)
 const change=/^d[0-3]$/.test(target)
 const reading=document.body.classList.contains('reading')
 if(!reading)saved=scrollY
 if(!['wallet','transport'].includes(target)&&folio&&a.closest('#primary')&&a.hasAttribute('aria-current')&&reading){
  if(wide.matches)q('#detail').scrollTop=0
  else window.scrollTo({top:0,behavior:'instant'})
  return
 }
 if(change){
 day=+target[1]
 target='schedule'
 saved=0
 }
 history.pushState({},'','#d'+day+(target==='schedule'?'':'-'+target))
 draw()
 if(change)q('.stream').scrollTop=0
 if(a.dataset.meal){const card=document.getElementById(a.dataset.meal);card.parentElement.querySelectorAll('.meal').forEach(x=>x.classList.toggle('picked',x===card));card.scrollIntoView({block:'start'});return}
 if(!wide.matches)window.scrollTo({top:target==='schedule'?saved:0,behavior:'instant'})
})
addEventListener('popstate',draw)
wide.addEventListener('change',draw)
draw()
queueMicrotask(()=>{updateDrive();spotlight()})
})()
