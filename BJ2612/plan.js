const $=q=>document.querySelector(q)
const date=Number(new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'}).replaceAll('-',''))
let day=date>=20261217&&date<=20261220?date-20261217:0
const labels={day1:'慕田峪',day2:'南山',day3:'故宫与景山',tools:'随行工具'}
document.querySelectorAll('#tools a').forEach(a=>labels[a.hash.slice(1)]=a.textContent)
const wide=matchMedia('(min-width:900px)')
function render(){
 const [,n,k]=location.hash.match(/^#d([0-3])(?:-([a-z0-9]+))?$/)||[]
 if(n!==undefined)day=Number(n)
 const topic=Object.hasOwn(labels,k)?k:'tools'
 const open=!!k
 document.body.classList.toggle('reading',open)
 document.querySelectorAll('section').forEach((e,i)=>e.hidden=i!==day)
 document.querySelectorAll('nav a').forEach((a,i)=>i===day?a.setAttribute('aria-current','date'):a.removeAttribute('aria-current'))
 $('#today').href=$('#back').href='#d'+day
 $('#title').textContent=labels[topic]
 $('#tools').hidden=topic!=='tools'
 $('#reader').hidden=topic==='tools'
 if(topic!=='tools')$('#reader').src='guide.html?panel#'+topic
 document.querySelectorAll('footer a').forEach(a=>a.classList.toggle('active',open?a.hash==='#'+topic:a.id==='today'))
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a)return
 e.preventDefault()
 const target=a.hash.slice(1)
 const next='#d'+day+'-'+target
 if(Object.hasOwn(labels,target)){
 if(!document.body.classList.contains('reading'))history.replaceState({y:scrollY},'','#d'+day)
 history.pushState({},'',next)
 }else{
 history.pushState({},'',a.hash)
 if(a.closest('nav')){if(wide.matches)$('#timeline').scrollTop=0;else window.scrollTo(0,$('aside').offsetTop+$('aside').offsetHeight)}
 }
 render()
})
window.addEventListener('popstate',render)
render()
