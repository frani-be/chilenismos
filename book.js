const chapters=[
 {
  word:'pololo',image:'pololo',title:'El pololo<br><em>zumba.</em>',tag:'De origen mapuche',color:'#2f6b3a',cloth:'#2b2438',
  text:'Tu pololo tiene nombre de escarabajo. En Chile, el pololo también es un insecto que vuela al anochecer, zumbando alrededor de la luz y de las flores.',
  alt:'Un pololo, escarabajo naranjo con franjas negras, vuela en círculos alrededor de un farol, sobre una pareja sentada en una banca.',
  detail:'En 1904, Rodolfo Lenz ya registraba los dos sentidos: el escarabajo que revolotea y el galán que le hace la corte a alguien. Para Lenz, la palabra venía del mapuche y era una imitación del zumbido.',
  before:['El insecto','varios coleópteros que revolotean al anochecer al rededor de la luz o de las flores','Rodolfo Lenz, 1904'],
  after:['La persona','Persona que mantiene con otra una relación afectiva menos formal que el noviazgo.','Diccionario de la lengua española'],
  action:'Leer la entrada de Lenz',url:'https://diccionariodechile.cl/entrada/lenz-1904/1151-pololo'
 },
 {
  word:'cachar',image:'cachai',title:'¿Cachai<br><em>o no cachai?</em>',tag:'Origen discutido',color:'#713381',cloth:'#262038',
  text:'Según el Diccionario de americanismos, cachar viene del inglés <i>to catch</i>, «agarrar». En Chile cachamos ideas, y con «¿cachai?» revisamos si quien nos escucha nos está siguiendo.',
  alt:'Una mujer atrapa en el aire una ampolleta encendida mientras se toca la sien.',
  detail:'No todos están de acuerdo con ese origen. El lingüista Johan Gille, siguiendo una idea de Lenz, propone que viene del antiguo verbo catar, que se remonta al latín captare. Por cualquiera de los dos caminos, agarrar con la mano terminó siendo agarrar una idea.',
  before:['En inglés','<i>to catch</i>, agarrar','Diccionario de americanismos'],
  after:['En Chile','Comprender lo dicho por alguien.','Diccionario de americanismos'],
  action:'Leer sobre ¿cachai?',url:'http://www.scielo.cl/scielo.php?pid=S0716-58112015000200013&script=sci_arttext'
 },
 {
  word:'taco',image:'taco',title:'Atrapada<br><em>en el taco.</em>',tag:'Origen incierto',color:'#a63420',cloth:'#522235',
  text:'Un taco es un pedazo de madera, corto y grueso, que se encaja en un hueco. En Chile, también es la fila de autos que no avanza.',
  alt:'Un gran bloque de madera tapa una avenida de Santiago llena de autos.',
  detail:'El Diccionario de americanismos registra en Chile otro uso cercano: el atasco de una tubería. Ningún diccionario explica cómo se pasó de la cuña al tránsito. Nuestra hipótesis: un taco es algo que tapa el paso.',
  before:['En la carpintería','Pedazo de madera, metal u otra materia, corto y grueso, que se encaja en algún hueco.','Diccionario de la lengua española'],
  after:['En la calle','Congestión, especialmente de vehículos que circulan por una calle.','Diccionario de americanismos'],
  action:'Ver la entrada «taco»',url:'https://www.asale.org/damer/taco'
 },
 {
  word:'pega',image:'pega',title:'Vamos<br><em>a la pega.</em>',tag:'Leyenda popular',color:'#8a5710',cloth:'#3b2a1e',
  text:'En Chile, la pega es el trabajo. Una historia muy repetida dice que la palabra nació en el siglo XVIII, con la construcción del puente de Cal y Canto sobre el Mapocho.',
  alt:'Un obrero une las piedras de un puente con una mezcla blanca, junto a un balde con cáscaras de huevo.',
  detail:'Según esa versión, las piedras del puente se pegaron con cal y claras de huevo, y quienes buscaban trabajo iban «a la pega». No encontramos fuentes que la confirmen. Lo documentado es más simple: el Diccionario de la lengua española registra pega como trabajo en Bolivia, Chile, Cuba y Ecuador.',
  before:['La acción','Acción de pegar.','Diccionario de la lengua española'],
  after:['El trabajo','Actividad que realiza habitualmente una persona para ganarse la vida.','Diccionario de americanismos'],
  action:'Ver la entrada «pega»',url:'https://dle.rae.es/pega'
 },
 {
  word:'al tiro',image:'altiro',title:'Lo hago<br><em>al tiro.</em>',tag:'Muchas teorías',color:'#285d86',cloth:'#1f2a3c',
  text:'Al tiro significa rápidamente o sin dilación. Un tiro también es un disparo, y casi todas las historias sobre su origen parten de ahí.',
  alt:'Una mujer sale corriendo por una puerta mientras una taza de café gira en el aire.',
  detail:'Se cuenta que en el campo se llamaba a almorzar con un disparo de escopeta, o que en los caminos de cerro se disparaba antes de las curvas para avisar. Ninguna de esas versiones está documentada. Y no es solo chilena: el diccionario la registra en once países, aunque la variante altiro es de Chile.',
  before:['El disparo','Disparo de un arma de fuego.','Diccionario de la lengua española'],
  after:['La prisa','Rápidamente o sin dilación.','Diccionario de la lengua española'],
  action:'Ver la entrada «tiro»',url:'https://dle.rae.es/tiro'
 },
 {
  word:'chamullo',image:'chamullo',title:'Puro<br><em>chamullo.</em>',tag:'Del caló',color:'#8a2f5e',cloth:'#2c1c34',
  text:'En caló, la lengua de los gitanos de España, chamullar era simplemente hablar. En Chile, un chamullo es palabrería para impresionar o convencer, y también la mentira con que alguien se justifica.',
  alt:'Un joven habla sin parar y de su boca sale una cinta de flores y estrellas, mientras una mujer lo escucha de brazos cruzados y con una ceja levantada.',
  detail:'El diccionario registra chamullar como «hablar» y lo hace venir del caló. De hablar a hablar de más hubo un paso corto. Y ya que estamos en confianza, una confesión: este cuaderno también está chamullado. Las fuentes son de verdad; el tono, puro chamullo.',
  before:['Chamullar','Hablar.','Diccionario de la lengua española, del caló'],
  after:['En Chile','Mentira, especialmente la usada para justificarse.','Diccionario de americanismos'],
  action:'Ver la entrada «chamullo»',url:'https://dle.rae.es/chamullo'
 }
]
const $=s=>document.querySelector(s)
const tabs=[...document.querySelectorAll('.tabs button')]
const pages=$('.pages')
const mobile=matchMedia('(max-width:800px),(max-aspect-ratio:4/5)')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const arrow='<svg aria-hidden="true" class="arrow"><use href="#arr"/></svg>'
const total=chapters.length*2
const sense=([label,text,source])=>`<div class="sense"><dt>${label}</dt><dd>«${text}»<cite>${source}</cite></dd></div>`
let current=-1
let playing=[]
function turn(index,direction=1,focus=false){
 index=(index+total)%total
 if(index===current)return
 playing.forEach(a=>a.cancel())
 playing=[]
 pages.querySelectorAll('[inert]').forEach(node=>node.remove())
 const old=[...pages.children]
 const chapter=Math.floor(index/2)
 const detail=index%2
 const c=chapters[chapter]
 const style=document.documentElement.style
 style.setProperty('--accent',c.color)
 style.setProperty('--cloth',c.cloth)
 tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===chapter))
 const suffix=detail?' detail':''
 const pad=n=>String(n).padStart(2,'0')
 const folio=`${pad(index+1)} / ${pad(total)}`
 const art=detail
  ?`<div class="entry"><p class="word">${c.word}</p><p class="origin">${c.tag}</p><dl>${sense(c.before)}<svg class="flower" aria-hidden="true"><use href="#aster"/></svg>${sense(c.after)}</dl></div>`
  :`<img src="assets/${c.image}.webp" draggable="false" alt="${c.alt}">`
 pages.innerHTML=`
 <div class="page art${suffix}">${art}</div>
 <article class="page copy${suffix}">
 ${detail?`<button class="back">${arrow} Volver a la palabra</button>`:`<div class="eyebrow"><svg class="flower" aria-hidden="true"><use href="#aster"/></svg>${c.tag}</div>`}
 <div class="content">
 <h2>${detail?'¿De dónde viene?':c.title}</h2>
 <p>${detail?c.detail:c.text}</p>
 ${detail?`<a class="link" href="${c.url}" target="_blank" rel="noopener">${c.action}${arrow.replace('arrow','arrow out')}</a>`:`<button class="link">Ver su historia${arrow}</button>`}
 </div><div class="folio">${folio}</div></article>`
 const fresh=[...pages.children]
 fresh[1].querySelector('button').onclick=()=>turn(detail?index-1:index+1,detail?-1:1,true)
 if(current!==-1 && !reduce.matches){
  if(mobile.matches){
   playing.push(pages.animate([{transform:`translateX(${direction*5}%) rotateY(${direction*10}deg)`,opacity:.45},{transform:'none',opacity:1}],{duration:400,easing:'ease-out'}))
  }else{
   const lead=direction>0?1:0
   old.forEach(el=>{el.inert=true;el.setAttribute('aria-hidden','true');el.style.setProperty('--accent',chapters[Math.floor(current/2)].color);pages.append(el)})
   const back=fresh[1-lead],front=old[lead]
   front.style.zIndex=3
   back.style.zIndex=4
   const timing={duration:820,easing:'cubic-bezier(.55,.05,.26,1)'}
   const rot=a=>`rotateY(${a*direction}deg)`
   playing.push(front.animate([{transform:rot(0)},{transform:rot(-90),filter:'brightness(.72)',offset:.5},{transform:rot(-180)}],timing))
   const finish=back.animate([{transform:rot(180)},{transform:rot(90),filter:'brightness(.8)',offset:.5},{transform:rot(0)}],timing)
   playing.push(finish)
   finish.onfinish=()=>{old.forEach(el=>el.remove());back.style.zIndex=''}
  }
 }
 current=index
 $('#announcement').textContent=`Página ${current+1}. ${detail?c.word+'. ':''}${fresh[1].querySelector('h2').innerText}`
 if(focus)fresh[1].querySelector('button').focus({preventScroll:true})
 if(mobile.matches&&$('.book').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
}
const book=$('.book')
const cover=$('#cover')
let closed=true
function setClosed(value){
 closed=value
 book.classList.toggle('closed',value)
 cover.inert=!value
 pages.inert=value
 $('.controls').inert=value
}
function openBook(index=0){
 if(index!==current){current=-1;turn(index)}
 setClosed(false)
 setTimeout(()=>{if(!closed)pages.querySelector('.copy button').focus({preventScroll:true})},reduce.matches?0:700)
}
function closeBook(){
 setClosed(true)
 cover.focus({preventScroll:true})
 if(mobile.matches&&book.getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
 $('#announcement').textContent='Portada. Chamullo chileno'
}
setClosed(true)
cover.onclick=()=>openBook(0)
tabs.forEach((t,i)=>t.onclick=()=>closed?openBook(i*2):turn(i*2,i*2>current?1:-1))
function step(sign,focus=false){
 const target=current+sign
 if(target<0||target>=total)closeBook()
 else turn(target,sign,focus)
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('.logo').onclick=()=>closed||closeBook()
const dialog=$('dialog')
$('#bio').onclick=()=>dialog.showModal()
$('.close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()})
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(closed){if(e.key==='ArrowRight')openBook(0);return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  const sign=e.key==='ArrowLeft'?-1:1
  step(sign,pages.contains(document.activeElement))
 }
})
let start
pages.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
pages.addEventListener('touchend',e=>{
 if(!start)return
 const dx=start.clientX-e.changedTouches[0].clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY)*1.4)step(Math.sign(dx))
 start=null
})
turn(0)
chapters.slice(1).forEach(c=>{const img=new Image();img.src=`assets/${c.image}.webp`})
