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
function draw(){
 const m=location.hash.match(/^#d([0-3])(?:-([\w-]+))?$/)
 if(m)day=+m[1]
 let key=m?m[2]||'schedule':location.hash.slice(1)||'schedule'
 const shot=Object.hasOwn(shots,key)
 let part=shot?'photo':key
 let group=groups.findIndex(([,map])=>Object.hasOwn(map,part))
 if(group<0){group=0;part='schedule'}
 const selected=part==='schedule'
 const current=selected&&wide.matches?['day1','day2','day3','rail'][day]:part
 const side=groups.find(([,map])=>Object.hasOwn(map,current))||groups[0]
 q('#primary').innerHTML=links(Object.fromEntries(groups.map(([label,map],i)=>[i===1?['day1','day2','day3','food'][day]:Object.keys(map)[0],label])),group===1?['day1','day2','day3','food'][day]:Object.keys(groups[group][1])[0])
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
})()
