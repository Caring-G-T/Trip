(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const groups=[
 ['行程',{schedule:'时间轴',review:'总览'}],
 ['探索',{day1:'长城',day2:'滑雪',day3:'故宫',photo:'摄影',food:'美食'}],
 ['出行',{rail:'铁路',stay:'住宿',transport:'交通',reserve:'预约'}],
 ['账本',{budget:'两人预算',ledger:'实际记账'}],
 ['准备',{gear:'装备',check:'行前清单',risk:'天气应变'}]]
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
function drive(key){
 const options=driveDays[day]
 const suffix=key.slice('transport-'.length)
 const leg=Object.hasOwn(options,suffix)?suffix:Object.keys(options)[0]
 title.textContent=labels[day].split(' ')[0]+' · '+options[leg]
 focus.replaceChildren()
 full.open=false
 const menu=document.createElement('div')
 if(Object.keys(options).length>1){
  menu.innerHTML=links(Object.fromEntries(Object.entries(options).map(([k,v])=>['transport-'+k,v])),'transport-'+leg)
  focus.append(menu)
 }
 const add=node=>focus.append(node.cloneNode(true))
 const note=text=>{const p=document.createElement('p');p.textContent=text;focus.append(p)}
 q('#switcher').hidden=day===3
 if(leg==='pick'){
  add(limits.querySelector('p'))
  pickup.querySelectorAll('p').forEach(add)
 }else if(leg==='south'){
  note('11:00 前回酒店取行李，打车去北京南站。目标 12:00 到站，遇拥堵提前出发。')
  note('12:00–12:40 安检、午餐、候车。13:00 乘 G17 返回上海站。')
  focus.insertAdjacentHTML('beforeend','<a class="jump" href="#rail">查看返程车次 ›</a>')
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
 if(status)status.textContent=q(day===1?'#evening':'#morning').textContent
}
q('#switcher select').addEventListener('change',()=>queueMicrotask(updateDrive))
function draw(){
 const m=location.hash.match(/^#d([0-3])(?:-([\w-]+))?$/)
 if(m)day=+m[1]
 let key=m?m[2]||'schedule':location.hash.slice(1)||'schedule'
 const shot=Object.hasOwn(shots,key)
 let part=shot?'photo':key
 if(part.startsWith('transport-'))part='transport'
 if(part==='transport')drive(key)
 let group=groups.findIndex(([,map])=>Object.hasOwn(map,part))
 if(group<0){group=0;part='schedule'}
 const selected=part==='schedule'
 const current=selected&&wide.matches?['day1','day2','day3','rail'][day]:part
 const side=groups.find(([,map])=>Object.hasOwn(map,current))||groups[0]
 q('#primary').innerHTML=links(Object.fromEntries(groups.map(([label,map],i)=>[i===1?['day1','day2','day3','food'][day]:Object.keys(map)[0],label])),group===1?['day1','day2','day3','food'][day]:Object.keys(groups[group][1])[0])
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
 all('#detail>section').forEach(x=>x.hidden=x.id!==(current==='ledger'?'budget':current))
 document.body.classList.toggle('reading',!selected)
 q('#detail').scrollTop=0
 if(current==='ledger')q('#ledger').scrollIntoView({block:'start'})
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
 if(change){
 day=+target[1]
 target='schedule'
 saved=0
 }
 history.pushState({},'','#d'+day+(target==='schedule'?'':'-'+target))
 draw()
 if(change)q('.stream').scrollTop=0
 if(a.dataset.meal){const card=document.getElementById(a.dataset.meal);card.parentElement.querySelectorAll('.meal').forEach(x=>x.classList.toggle('picked',x===card));card.scrollIntoView({block:'start'});return}
 if(!wide.matches&&target!=='ledger')window.scrollTo({top:target==='schedule'?saved:0,behavior:'instant'})
})
addEventListener('popstate',draw)
wide.addEventListener('change',draw)
draw()
queueMicrotask(updateDrive)
})()
