(()=>{
 const q=s=>document.querySelector(s),field=k=>q('[data-save="car-'+k+'"]')
 const plan=q('[data-save=returnPlan]'),mode=field('mode'),fuel=field('fuel')
 const value=k=>Number(field(k).value)||0
 const msg=q('#carMsg')
 function calculate(){
  const early=plan.value==='B',method=mode.value
  q("#drinkPlan").textContent=early?"B · 仅实际完成还车且不再驾驶后，才考虑含酒精款。建议豆之乐配旧墙歌。":"A · 次晨还车，驾驶人仅选确认 0.0% 的饮品。先问豆之乐与绿林间能否满足。"
  const note=early?'B · 18 日晚提前还车仅作模拟，先确认柜机、费用和提前结束权限。':'A · 18 日晚在王府井过夜停车，19 日 08:00 前北京站还车。'
  q('#returnNote').textContent=note
  document.querySelectorAll('.returnInfo').forEach(el=>el.textContent=note)
  q('#carLink').textContent='一嗨 CT5 已租 · '+(early?'试算 18 日晚还 ›':'19 日早还 ›')
  q('#evening').textContent=early?'先补油，到北京站还车，取齐行李再打车去酒店。未确认前按 A 执行。':'自驾返王府井，途中按订单补油。确认夜间停车、封顶价和早晨出库。'
  q('#when').textContent=early?'07:00–07:50':'06:45–08:00'
  q('#morning').textContent=early?'仅昨晚已完成还车时，可选西北角楼晨光。':'行李留酒店，06:45 出库，目标 07:20 到北京站、07:45 完成还车。取消晨拍，再前往午门。'
  for(const k of ['total','split','daily','cover','gas'])field(k).parentElement.hidden=k==='gas'?fuel.value!=='custom':k==='cover'?method==='total':k!==method
  const base=[method,'park','toll']
  if(method!=='total')base.push('cover')
  if(fuel.value==='custom')base.push('gas')
  const rent=value(method)*(method==='daily'?2:1)+(method==='total'?0:value('cover'))
  const common=value('park')+value('toll')+(fuel.value==='custom'?value('gas'):Number(fuel.value))
  const choices=[['A','19 日早还',['night','a']],['B','18 日晚还',['b','fee','refund']]]
  let selected
  q('#compare').replaceChildren()
  for(const [id,label,extra] of choices){
   const pending=base.concat(extra).filter(k=>!field(k).value||!field(k).validity.valid)
   const cost=rent-(id==='B'?value('refund'):0)
   const other=common+extra.filter(k=>k!=='refund').reduce((s,k)=>s+value(k),0)
   const line=document.createElement('p')
   const valid=!pending.length&&cost>=0
   line.textContent=id+' · '+label+'　'+(cost<0?'请核对退费':(valid?'合计':'已填小计')+' ¥'+(cost+other).toFixed(2))+(pending.length?'（待填 '+pending.length+' 项）':'')
   if(id===plan.value){line.className='chosen';selected={valid,cost,other}}
   q('#compare').append(line)
  }
  q('#applyCar').disabled=!selected.valid
  msg.textContent=selected.valid?'写入将替换前两天交通预算，不改实际金额。':'补齐选中方案后可写入。原交通预算暂保留，切换方案不会自动覆盖。'
  return selected
 }
 document.addEventListener('input',e=>{if(e.target===plan||e.target.closest('#carCalc'))calculate()})
 document.addEventListener('change',e=>{if(e.target===plan||e.target.closest('#carCalc'))calculate()})
 q('#applyCar').onclick=()=>{
  const {valid,cost,other}=calculate()
  if(!valid||!confirm('替换前两日交通预算？实际支出不变。'))return
  ;[cost,other].forEach((v,i)=>{
   const el=q('[data-save=b-t'+(i+1)+']')
   el.value=v.toFixed(2)
   el.dispatchEvent(new Event('input',{bubbles:true}))
  })
  msg.textContent='已写入 '+plan.value+' 预算。第 1 行交通计两日含保障租金，第 2 行计油路停和接驳。'
 }
 calculate()
})()
