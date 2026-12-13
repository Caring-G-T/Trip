(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const pendingTickets=[2,14,26,27]
const ticketNames={2:'故宫 · 19 日上午场两张',14:'慕田峪 · 门票及缆车',26:'南山 · 日场雪票',27:'珍宝馆预约与钟表馆选择'}
const groups=[
 ['票务优先',[2,26,14,27]],
 ['出发前 · 交通与住宿',[9,5,10,6,8,7,11,12]],
 ['出发前 · 游玩与补给',[21,15,24,25,16,23,28]],
 ['12.17 · 慕田峪',[22]],['12.18 · 南山',[29]],['12.19 · 故宫与返程准备',[30,31,20]]
]
const labels={2:'12.13 查故宫 19 日上午票并预约两张',26:'12.17 前预约南山日场票',15:'确认南山营业时间与雪道开放',24:'核对雪票包含的装备、头盔、护具、保险及押金',23:'给摄影设备充电，检查存储空间',29:'18 日晚复核次日体力及备选票务'}
const ids=groups.flatMap(g=>g[1])
const source=['自带','现场租赁','待购买','待确认','不带']
const owner=['两人各带','Pog','Starry','共用']
const gearGroups=all('#gear>div[hidden] details').map(d=>[d.querySelector('summary').textContent,[...d.querySelectorAll('select')].map(el=>el.dataset.save.slice(5))])
gearGroups.unshift(['证件与订单',['身份证','驾驶证','故宫订单截图']])
gearGroups.at(-1)[1]=gearGroups.at(-1)[1].filter(n=>!gearGroups[0][1].includes(n))
const grouped=gearGroups.flatMap(g=>g[1])
gearGroups.at(-1)[1].push(...all('#gear .gearstatus').map(el=>el.dataset.save.slice(5)).filter(n=>!grouped.includes(n)))
const gearNames=gearGroups.flatMap(g=>g[1])
const defaults=new Set([...gearGroups[3][1],'清真便餐','湿衣袋','能量补给','故宫订单截图','驾驶证'])
const byDay=[[14,5,6,8,9,10,16,21,22,23],[26,5,7,11,12,15,16,24,25,29],[2,27,28,30,31],[20]]
let selectedTasks=-1
let pack,weather,filter=0,onlyOpen=false,weatherDay=Number(q('#dates').dataset.day)||0
function restore(){
 pack=state.pack||={}
 weather=state.weather||={}
 for(const n of gearNames){
  const old=q('[data-save="gear-'+n+'"]')?.value
  const previous=pack[n]
  if(previous)previous.who=travelerName(previous.who)
  if(!previous||!owner.includes(previous.who)||!source.includes(previous.how)){
   pack[n]={who:defaults.has(n)?'共用':'两人各带',how:source.includes(old)?old:'自带',done:old==='已准备/已落实'?3:0}
  }
 }
 for(let i=0;i<4;i++)if(!weather[i]||![0,1,2].includes(weather[i].mode))weather[i]={mode:0,stamp:''}
}
function persist(){
 try{localStorage.setItem('preview-bj2026v34',JSON.stringify(state))}
 catch{if(!q('#prepError'))q('.brand').insertAdjacentHTML('afterend','<p id="prepError">无法保存进度，请在账本总览导出备份。</p>')}
}
const needed=x=>x.how==='不带'?0:x.who==='两人各带'?3:x.who==='Starry'?2:1
const done=x=>(x.done&needed(x))===needed(x)
function line(n){
 const x=pack[n],mask=needed(x)
 const pieces=mask===3?[[1,'Pog'],[2,'Starry']]:mask?[[mask,x.who]]:[]
 return '<div class="packLine"><button type="button" data-config="'+n+'">'+n+'<small>'+x.how+' · '+x.who+' ›</small></button><div>'+pieces.filter(([,name])=>!filter||owner[filter]===name).map(([bit,name])=>'<button aria-label="'+n+' · '+name+'" data-name="'+n+'" data-bit="'+bit+'" aria-pressed="'+!!(x.done&bit)+'">'+(x.done&bit?'✓ ':'')+name+'</button>').join('')+'</div></div>'
}
function packing(){
 const visible=n=>{
  const x=pack[n]
  return (!onlyOpen||!done(x))&&(!filter||x.who===owner[filter]||filter<3&&x.who===owner[0])&&!(onlyOpen&&filter&&filter<3&&x.who===owner[0]&&(x.done&filter))
 }
 const list=gearGroups.map(([name,items])=>{
  const rows=items.filter(visible)
  return rows.length?'<article><h3>'+name+'</h3>'+rows.map(line).join('')+'</article>':''
 }).join('')
 q('#packs').innerHTML='<div class="prepStats">'+packStats()+'</div><div class="prepTabs">'+['全部','Pog','Starry','共用'].map((s,i)=>'<button data-filter="'+i+'" aria-pressed="'+(filter===i)+'">'+s+'</button>').join('')+'</div><label class="prepItem"><input type="checkbox" id="openOnly" '+(onlyOpen?'checked':'')+'>只看未落实</label><small>点物品名分工或改来源。勾选表示已带好或已落实租赁。分工仅保存在本机。</small>'+(list||'<p>当前筛选没有待显示的物品。</p>')
}
function packStats(){
 const active=gearNames.filter(n=>needed(pack[n]))
 return '行李已落实 '+active.filter(n=>done(pack[n])).length+' / '+active.length+' 项'
}
const dialog=document.createElement('dialog')
dialog.id='packEdit'
dialog.innerHTML='<form method="dialog"><h3></h3><label>谁负责<select>'+owner.map(s=>'<option>'+s+'</option>').join('')+'</select></label><label>来源<select>'+source.map(s=>'<option>'+s+'</option>').join('')+'</select></label><p>修改分工或来源后，此项需重新确认。</p><button value="cancel">取消</button> <button value="save">保存</button></form>'
document.body.append(dialog)
let editing
dialog.onclose=()=>{
 if(dialog.returnValue!=='save')return
 const [who,how]=[...dialog.querySelectorAll('select')].map(el=>el.value)
 const x=pack[editing]
 if(x.who!==who||x.how!==how){pack[editing]={who,how,done:0};persist();packing();board()}
}
q('#packs').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.config){
  editing=d.config
  dialog.returnValue=''
  dialog.querySelector('h3').textContent=editing
  const [a,c]=dialog.querySelectorAll('select')
  a.value=pack[editing].who;c.value=pack[editing].how
  dialog.showModal();return
 }
 if(d.filter!==undefined)filter=Number(d.filter)
 if(d.name){pack[d.name].done^=Number(d.bit);persist();board()}
 packing()
}
q('#packs').onchange=e=>{if(e.target.id==='openOnly'){onlyOpen=e.target.checked;packing()}}
const weatherPlans=[
 ['慕田峪','核对怀柔风力、结冰、缆车和摆渡末班。','延后或取消登城，改室内参观或清真美食。','day1'],
 ['南山','核对密云道路、雪场公告和开放雪道。','雪场关闭时取消滑雪，道路危险时暂停自驾。','day2'],
 ['故宫与景山','核对能见度、开放公告与当日门票。','缩短户外路线，按票务和体力重选 A / B / C。','day3'],
 ['什刹海与返程','复核降雪、路况与北京南站车次。','缩短胡同散步，提前取箱，优先保证 13:00 的 G17。','rail']
]
const modes=['待核对','沿用主线','启用备选']
function conditions(){
 const i=weatherDay,x=weather[i],[name,hint,alt,key]=weatherPlans[i]
 q('#weatherPlan').innerHTML='<div class="prepTabs">'+weatherPlans.map((_,j)=>'<button data-weather="'+j+'" aria-pressed="'+(j===i)+'">12.'+(17+j)+'</button>').join('')+'</div><article><h3>'+name+'</h3><p>'+hint+'</p><p class="hint">'+alt+'</p><a class="jump" href="https://www.weather.com.cn/" target="_blank" rel="noopener">中国天气网 ↗</a>　<a class="jump" href="#'+key+'">查看攻略 ›</a></article><article><h3>当天决定</h3><p>手动核对后选择，仅更新行程提示，原计划和订单保留。</p><div class="prepTabs">'+modes.map((t,j)=>'<button data-mode="'+j+'" aria-pressed="'+(x.mode===j)+'">'+t+'</button>').join('')+'</div><p id="stamp"></p><a href="#d'+i+'" class="jump">打开 12.'+(17+i)+' 行程 ›</a></article>'
 q('#stamp').textContent=x.mode?'手动更新 · '+x.stamp+'（北京时间）':'未核对 · 无实时天气数据'
}
q('#weatherPlan').onclick=e=>{
 const d=e.target.dataset
 if(d.weather!==undefined)weatherDay=+d.weather
 else if(d.mode!==undefined){
  weather[weatherDay]={mode:+d.mode,stamp:new Date().toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false})}
  persist();board()
 }else return
 conditions()
}
const taskRow=id=>pendingTickets.includes(id)?'<a class="prepItem" href="#reserve-'+id+'"><span>'+(labels[id]||tasks[id])+'</span><small>'+(state[id]?'已落实':'去票务')+' ›</small></a>':'<label class="prepItem"><input type="checkbox" data-task="'+id+'" '+(state[id]?'checked':'')+'><span>'+(labels[id]||tasks[id])+'</span></label>'
const ticketRow=id=>'<label class="prepItem"><input type="checkbox" data-task="'+id+'" '+(state[id]?'checked':'')+'><span>'+ticketNames[id]+'</span><small>'+(state[id]?'已落实':'待确认')+'</small></label>'
const pinned='D8、G17 已购 · 两家酒店已订 · 一嗨 CT5 已租'
function board(){
 const visible=selectedTasks<0?ids:byDay[selectedTasks]
 const complete=visible.filter(i=>state[i])
 const wasOpen=q('#completed')?.open
 q('#taskBoard').innerHTML='<div class="prepTabs">'+['全部','17日','18日','19日','20日'].map((t,i)=>'<button data-scope="'+(i-1)+'" aria-pressed="'+(i-1===selectedTasks)+'">'+t+'</button>').join('')+'</div><div class="prepStats">待办剩余 '+(visible.length-complete.length)+' 项<progress max="'+visible.length+'" value="'+complete.length+'"></progress><a href="#gear">'+packStats()+' ›</a><a href="#risk">天气已核对 '+weatherPlans.filter((_,j)=>weather[j].mode).length+' / 4 天 ›</a></div>'+groups.map(([name,keys])=>{
 const open=keys.filter(i=>visible.includes(i)&&!state[i])
 return open.length?'<article><h3>'+name+'</h3>'+open.map(taskRow).join('')+'</article>':''
 }).join('')+'<details id="completed" '+(wasOpen?'open':'')+'><summary>已完成 '+complete.length+' 项 · 已确认订单</summary><p>'+pinned+'</p>'+complete.map(taskRow).join('')+'</details>'
 const scenes=[[14,'12.17 · 慕田峪','day1','核对门票、缆车及末班时间'],[26,'12.18 · 南山','day2','微信搜索北京南山滑雪场官方票务，核对装备和押金'],[2,'12.19 · 故宫与场馆','day3','核对上午场、入场凭证与附加票']]
 const wanted=Number(location.hash.split('reserve-')[1])
 if(pendingTickets.includes(wanted))scenes.sort((a,b)=>Number(b[0]===(wanted===27?2:wanted))-Number(a[0]===(wanted===27?2:wanted)))
 q('#ticketBoard').innerHTML='<small>已落实 '+pendingTickets.filter(i=>state[i]).length+' / 4 项 · 手动记录，不会自动购票</small>'+scenes.map(([id,name,guide,note])=>'<article><h3>'+name+'</h3>'+ticketRow(id)+(id===2?ticketRow(27):'')+'<p>'+note+'</p><a class="jump" href="#'+guide+'">查看攻略 ›</a>'+(id===2?'　<a class="jump" href="https://ticket.dpm.org.cn/">故宫官方预约 ↗</a>':'')+'</article>').join('')+'<a class="jump" href="#check">查看待办 ›</a>'
 q('#palaceTicket').textContent=state[2]?'上午票已确认。':'上午票待确认。'
 q('#palaceNote').textContent=state[2]?'19 日上午场已确认。':'计划 13 日查 19 日上午场两张余票。'
 q('#review p').textContent=pinned+'。故宫'+(state[2]?'已确认':'待预约')+'，南山雪票'+(state[26]?'已落实':'待购')+'。'
 q('#day2 h2').textContent='南山单板'
 for(const [k,id] of [['day1',14],['day2',26],['day3',2]]){
  const link=q('#'+k+' .statusNote')||document.createElement('p')
  link.className='statusNote'
  link.innerHTML='<a class="jump" href="#reserve-'+id+'">'+ticketNames[id]+' · '+(state[id]?'已落实':'待确认')+' ›</a>'
  q('#'+k+' h2').after(link)
 }
 for(let i=0;i<4;i++){
  const section=q('#d'+i),bar=section.querySelector('.dayReady')||document.createElement('div')
  bar.className='dayReady'
  const id=[14,26,2,1][i],name=['长城票及缆车','南山票','故宫票','G17'][i]
  const mode=weather[i].mode
  const left=byDay[i].filter(k=>!state[k]).length
  bar.innerHTML='<a href="#'+(i===3?'rail':'reserve-'+id)+'">'+name+' · '+(state[id]?'已确认':'待确认')+' ›</a><a data-day-check="'+i+'" href="#check">待办 '+left+' ›</a><a href="#risk">'+(mode===0?'天气待核':modes[mode])+' ›</a>'+(mode===2?'<div class="hint">备选提示 · '+weatherPlans[i][2]+' 下方保留原时间轴。</div>':'')
  section.querySelector('ol').before(bar)
 }
}
document.addEventListener('click',e=>{
 const anchor=e.target.closest('a[href="#check"]')
 if(anchor&&!anchor.closest('#ticketBoard'))selectedTasks=anchor.hasAttribute('data-day-check')?Number(anchor.dataset.dayCheck):-1
 else if(e.target.hasAttribute('data-scope'))selectedTasks=Number(e.target.dataset.scope)
 else return
 board()
},true)
document.addEventListener('change',e=>{
 const id=e.target.dataset.task
 if(id===undefined||!ids.includes(+id))return
 state[id]=e.target.checked;persist();board()
})
q('#reset').onclick=()=>{
 if(!confirm('清除所有日期的普通待办勾选？保留票务、已确认订单、行李、天气决定和账本。'))return
 for(const i of ids)if(!pendingTickets.includes(i))state[i]=false
 persist();board()
}
function ticketView(){
 const hold=location.hash.endsWith('reserve-hold')
 q('#deposits').hidden=!hold
 q('#ticketBoard').hidden=hold
 q('#reserve h2').textContent=hold?'押金与退还':'场馆票务'
 all('#ticketTabs a').forEach((a,i)=>i===Number(hold)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
}
document.addEventListener('prepDay',e=>{
 if(e.detail.current==='reserve'){ticketView();board()}
 if(e.detail.current==='risk'){weatherDay=e.detail.day;conditions()}
})
function refresh(){restore();ticketView();packing();conditions();board();persist()}
document.addEventListener('prepRestore',refresh)
refresh()
})()
