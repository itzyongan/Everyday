const $ = id => document.getElementById(id)
const icons = {
lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
cube:'<path d="m12 2 10 5.5v10L12 23 2 17.5v-10Zm0 21V12L2 7.5M12 12l10-4.5M7 5l10 5"/>',
moon:'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
eye:'<path d="M2 12Q12 -4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1-2 3-2h3m-3-3 3 3-3 3"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v7q0 2 2 2"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
shield:'<path d="M12 2 3 6q0 12 9 16 9-4 9-16Zm-4 10 3 3 5-6"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
drink:'<path d="M4 7h16l-2 14H6Zm8 0 2-5h5M5 11h14"/>',
food:'<path d="M12 8C-2 1 3 24 11 21h2c8 3 13-20-1-13Zm0-1q0-5 5-5"/>',
reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>'
}
icons.hide=icons.eye+'<path d="M3 3l18 18"/>'
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
function setTheme(dark){
 document.body.classList.toggle('dark',dark)
 $('theme').firstChild.innerHTML=icon(dark?'sun':'moon')
 $('theme').ariaLabel=dark?'Light mode':'Dark mode'
 try{localStorage.setItem('everyday-theme',dark?'dark':'light')}catch{}
}
let preference
try { preference=localStorage.getItem('everyday-theme') } catch {}
setTheme(preference ? preference==='dark' : matchMedia('(prefers-color-scheme: dark)').matches)
$('theme').onclick=()=>setTheme(!document.body.classList.contains('dark'))
const pw=$('pw')
function reveal(show){
 pw.type=show?'text':'password'
 $('eye').ariaLabel=show?'Hide password':'Show password'
 $('eye').firstChild.innerHTML=icon(show?'hide':'eye')
}
$('eye').onclick=()=>{reveal(pw.type==='password');pw.focus()}
function evaluatePassword(){
 const n=Array.from(pw.value).length
 $('count').textContent=n+' character'+(n===1?'':'s')
 $('copy').disabled=!n
 const result=n?zxcvbn(pw.value):null
 const score=result?result.score+1:0
 $('rating').textContent=['—','Very weak','Weak','Fair','Strong','Very strong'][score]
 $('meter').style.setProperty('--score',['','#f65545','#ff8451','#ffb41c','#7dc993','#38bb88'][score])
 Array.from($('meter').children).forEach((bar,i)=>bar.classList.toggle('on',i<score))
 $('time').textContent=result?result.crack_times_display.offline_fast_hashing_1e10_per_second:'—'
}
pw.oninput=evaluatePassword
$('generate').onclick=()=>{
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@'
 pw.value=Array.from(crypto.getRandomValues(new Uint8Array(20)),x=>alphabet[x%64]).join('')
 reveal(false)
 evaluatePassword()
}
let timer
function toast(message){
 clearTimeout(timer)
 $('toast').textContent=message
 timer=setTimeout(()=>$('toast').textContent='',2800)
}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(pw.value);toast('Password copied')}
 catch{pw.select();toast('Copy unavailable. Use your device’s copy command.')}
}
let food=false
const grams=$('grams'),amount=$('amount')
const format=x=>x>0&&x<.1?'<0.1':Number(x.toFixed(1)).toLocaleString('en-US')
function calculate(){
 const invalid=[grams,amount].some(el=>!el.validity.valid)||(food&&grams.valueAsNumber>100)
 const value=grams.valueAsNumber*amount.valueAsNumber/100
 const valid=!invalid&&Number.isFinite(value)&&value<=1e12
 const total=valid?Number(value.toPrecision(14)):0
 $('error').textContent=invalid?'Use non-negative numbers'+(food?' and at most 100 g of sugar per 100 g.':'.'):!valid&&grams.value&&amount.value?'Enter smaller amounts.':''
 $('result').textContent=valid?format(total)+' g':'—'
 $('spoons').textContent=valid?'≈ '+format(total/4)+' teaspoons':''
 $('limits').innerHTML=''
 for(const [name,limit] of [['Women',25],['Men',36]]){
 const line=document.createElement('div')
 line.className='row'+(valid&&total>limit?' over':'')
 const diff=Number(Math.abs(total-limit).toPrecision(12))
 line.innerHTML='<b>'+name+' · '+limit+' g</b><span>'+(valid?Math.round(total/limit*100)+'% · '+(diff?format(diff)+' g '+(total>limit?'over':'below'):'at limit'):'—')+'</span>'
 $('limits').append(line)
 }
}
function mode(isFood){
 food=isFood
 $('drink').ariaPressed=String(!food)
 $('food').ariaPressed=String(food)
 document.querySelectorAll('.unit').forEach(el=>el.textContent=food?'g':'ml')
 grams.placeholder=food?'60':'10.6'
 amount.placeholder=food?'45':'330'
 grams.value=amount.value=''
 calculate()
}
$('drink').onclick=()=>food&&mode(false)
$('food').onclick=()=>!food&&mode(true)
$('reset').onclick=()=>mode(food)
$('example').onclick=()=>{grams.value=grams.placeholder;amount.value=amount.placeholder;calculate()}
grams.oninput=amount.oninput=calculate
function route(){
 toast('')
 const sweet=location.hash==='#sugar'
 document.body.classList.toggle('sweet',sweet)
 for(const id of ['passwordPanel','strength','actions','sugarPanel','total']){
 $(id).toggleAttribute('hidden',sweet===['passwordPanel','strength','actions'].includes(id))
 }

 $(sweet?'sugarLink':'passLink').setAttribute('aria-current','page')
 $(sweet?'passLink':'sugarLink').removeAttribute('aria-current')
 document.querySelector('h1').textContent=sweet?'Sugar calculator':'Password strength checker'
 document.querySelector('#intro p').textContent=sweet?'Calculate sugar per serving using the nutrition label.':'Check your password strength and estimated crack time.'
 document.title=(sweet?'Sugar calculator':'Password strength checker')+' · Everyday'
 $('note').innerHTML='<i>'+icon(sweet?'info':'shield')+'</i>'+(sweet?'Daily limits apply to added sugar only':'Your password stays on this device')
 if(sweet){pw.value='';reveal(false);evaluatePassword()}
 calculate()
 window.scrollTo(0,0)
}
window.onhashchange=route
route()
const dialog=document.querySelector('dialog')
$('help').onclick=()=>{
 $('details').innerHTML=location.hash==='#sugar'?
 '<p>Multiply the sugar per 100 ml or 100 g by your serving size and divide by 100. One teaspoon is roughly 4 g.</p><p>For the daily comparison, enter added sugar only. Total sugar may include naturally occurring sugars. The percentages compare this serving alone with the <a href="https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sugar/how-much-sugar-is-too-much/" target="_blank" rel="noreferrer">American Heart Association guidelines</a> for adults.</p>':
 '<p>The checker uses zxcvbn on your device to recognize common words, repeats and predictable patterns. It estimates crack time at 10 billion guesses per second. Actual times vary widely.</p><p>Try a sample instead of a real password. The generator creates 20 random characters. Use a unique password for each account.</p><p>Passwords are never saved by this page. Copying places the password on your clipboard.</p>'
 dialog.showModal()
}
$('close').onclick=()=>dialog.close()


