const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)]
const rm=matchMedia('(prefers-reduced-motion: reduce)')
const families=['garden','dawn','bloom'], keys=['bill','parcel','health','taxi','city'], lineart=['zap','package','heart-pulse','car-front','contact-round']
const styles=[
 ['园窗，留一片空白。','取窗框的转角和竹叶的青绿。深色勾出轮廓，浅色只点亮一个细节。','园窗'],
 ['云海，光落在山脊上。','顺着云层的起伏，叠两片深浅不同的蓝。让天空的暖色只在边缘露一点。','云海'],
 ['花市，把颜色折进形状。','把花瓣的卷边画成圆角。每个服务有自己的颜色，只留一处翻折。','花市']]
const motifs=[
 ['生活缴费','闪电的折角，缩小后依然清晰。',['框住一道闪电。','断开的窗框给闪电让出空间。','沿两侧收圆，留出两个开口。','用竹青点出中央的闪电。'],['用两片蓝，画一道闪电。','让云层的曲线穿过闪电中段。','上下折角朝向相反的方向。','深蓝托住下半段，顶端留一线晨光。'],['让插头长出圆角。','把插脚和弧形底座连起来。','两根插脚连着花瓣形的底座。','叶绿衬出中央的白色闪电。']],
 ['我的快递','纸箱的折线和封条最容易辨认。',['沿窗棂，折出三个面。','借六角窗的外形画包裹。封条是唯一跳出轮廓的颜色。','三条线交于中心，拼出六个角。','深绿描边，浅绿标出封条。'],['云层漫过纸箱。','借山脊的深浅，把一个六边形分出正面、顶面和侧面。','给封箱带留出一道白。','浅蓝迎光，侧面压暗，云影落在下沿。'],['轻轻掀开盒盖。','借花瓣翻起的角度，让盒盖略微倾斜。','收圆箱底，把封条放在正中。','橙色盒身托住杏黄的盖子。']],
 ['医疗健康','保留心形，简化内部的心电线。',['让心形留一个开口。','像透过花窗看景，视线先落在中间的十字上。','把下端断开，给轮廓留白。','浅绿十字与深色外缘分开。'],['把十字留在天光里。','下沉的山影托住一颗心。','两瓣相接，中间留白。','白色十字落在深浅蓝交界处。'],['两瓣合成一颗心。','一片花瓣向内卷，露出浅色的背面。','圆弧向下收成心尖。','珊瑚色的翻折避开中央十字。']],
 ['打车','车顶和车灯是最简洁的线索。',['用一横分开车窗与灯。','像窗框里的横棂，车窗和车身共用一条边。','把轮子收成两个短画。','浅绿车灯成对出现。'],['让天光落在车窗。','以一条弧线划过车头，让两盏灯保持对称。','车顶收窄，保留出租车顶灯。','浅蓝风挡与暖色顶灯拉开层次。'],['把车头收成一片弧。','借花瓣外沿的圆角，收住车顶和轮子。','车头横向展开，车灯微微上挑。','金黄色车身衬出两盏白灯。']],
 ['市民中心','证件框让头像和个人入口有所区别。',['从屋檐，看到门洞。','取园窗背后的屋檐，用两条短竖线撑起入口。','屋檐舒展，中间留拱门。','竹青只标出入口。'],['檐下，留一扇门。','从晨光里的屋脊提取一折一弧。','让门洞占据中轴。','把屋顶提亮，留一颗暖色的光点。'],['让屋檐像花瓣一样舒展。','从花萼的翻边取形，给屋檐两侧留出弧度。','一片屋檐，一道拱门。','浅紫檐面和深紫墙体相接。']]]
families.push('linear')
keys.push('mobile','rail','film')
lineart.push('smartphone-charging','line-rail','line-film')
styles.push(['一笔勾形，浅色托底。','像远山映在湖面，轮廓清晰，倒影轻淡。用等粗的线勾出物件，取线条的颜色，淡淡铺一层圆底。','线性'])
motifs.push(['手机充值','竖屏轮廓和闪电一起表示充值。'],['火车票','车窗、车灯和两条铁轨组成车头。'],['电影票','用一块场记板和播放三角形表示电影。'])
;[
 ['一道闪电。','折角保留方向，线端轻轻收圆。','上窄下宽，转折处留白。','蓝色线条落在淡蓝圆底上。'],
 ['三条线，折出纸箱。','三条棱线交于一点，顶面再添一笔封箱带。','六边形内分出三个面。','纸箱的暖棕色在圆底上淡开。'],
 ['心形里的一次起伏。','心电线横穿心形，起伏处留出空隙。','两段圆弧向下收尖。','用青绿区分健康服务。'],
 ['从正面看一辆车。','两点车灯，两个短轮脚，把车头留在正中。','一横隔开车窗与车身。','深灰蓝勾边，底色偏冷。'],
 ['一张小小的证件。','沿着证件框留出两处装订孔，和个人头像区分。','头像居中，肩线接住下边。','紫灰圆底衬出证件轮廓。'],
 ['屏幕里的一道闪电。','用手机边框把充值和生活缴费区分开。','竖向圆角框内留白。','沿用缴费的蓝色。'],
 ['让铁轨露出一点。','两截短轨道接住车身。','车窗对称，车灯成对。','青绿勾勒车头。'],
 ['从场记板看见电影。','一排斜纹点出场记板的开合方向。','三角形居中。','用暖棕色勾出斜纹。']
].forEach((x,i)=>{motifs[i][5]=x})
document.documentElement.dataset.iconMode=3

let modeIndex=3,serviceIndex=1
const getFrame=id=>'frames/'+id+'.webp'
const getAsset=id=>'assets/'+id+'.svg'
const fly=(el,d=340)=>{if(!rm.matches)el.animate([{opacity:.42,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:d,easing:'cubic-bezier(.2,.7,.3,1)'})}
const sourceKey=i=>families[modeIndex]+'-'+keys[i]
function choose(n){
 serviceIndex=n
 const [t,c,a,b]=motifs[n][2+modeIndex]
 $$('#switcher button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 $('#chosen').textContent=motifs[n][0]+'　/　'+styles[modeIndex][2]
 $('#ev-title').textContent=t;$('#ev-note').textContent=c
 $$('.stages article').forEach((el,i)=>{
 const mark=document.createElement(i?'img':'i')
 if(i===0){mark.className='u-icon';mark.style.setProperty('--url','url('+getAsset(lineart[n])+')');mark.setAttribute('aria-hidden','true')}
 else{mark.src=getAsset(i===1&&modeIndex===3?lineart[n]:sourceKey(n)+(i===1?'-flat':''));mark.alt=motifs[n][0]+(i===1?'的轮廓':'的图标')}
 $('.phase',el).replaceChildren(mark);$('p',el).textContent=[motifs[n][1],a,b][i]
 })
}
function selectFamily(i){
 modeIndex=i
 document.documentElement.dataset.iconMode=i
 if(i!==3&&serviceIndex>4)serviceIndex=1
 $('#icons').dataset.mode=String(i)
 if(i===3 && $('[data-ver="old"]').getAttribute('aria-pressed')==='true') $('[data-ver="new"]').click()
 $$('[data-family]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.family===i))
 $('#concept').textContent=styles[i][0];$('#inspiration').textContent=styles[i][1]
 for(const q of ['#switcher img','.service-sample .fresh','.art-0 img'])
 $$(q).forEach((img,j)=>{if(j>4&&i!==3)return;img.src=getAsset(sourceKey(j));fly(img,300+35*j)})
 const target=$('.screen .proof')
 matchSample(i)
 const url=getFrame(families[i])
 const n=new Image()
 n.onerror=()=>{if(n.src.endsWith('.webp'))n.src=url.replace('.webp','.png')}
 n.onload=()=>{if(i===modeIndex){target.src=n.getAttribute("src");target.alt='首页。'+styles[i][2]+'图标与轻量语音入口。';if(!rm.matches)target.animate([{opacity:.76},{opacity:1}],{duration:260})}}
 n.src=url
 choose(serviceIndex)
 resetStrips()
}
$$('[data-family]').forEach(b=>b.onclick=()=>{if(+b.dataset.family!==modeIndex)selectFamily(+b.dataset.family)})
$$('#switcher button').forEach((b,i)=>b.onclick=()=>{
 choose(i)
 if(modeIndex===3){
  const wrap=b.parentElement
  const diff=b.getBoundingClientRect().left-wrap.getBoundingClientRect().left
  if(diff<0||diff+b.offsetWidth>wrap.clientWidth)wrap.scrollBy({left:diff-wrap.clientWidth/2+b.offsetWidth/2,behavior:rm.matches?'instant':'smooth'})
  return
 }
 let top=$('#switcher').getBoundingClientRect().top
 if(top>148||top<58)window.scrollTo({top:window.scrollY+top-98,behavior:rm.matches?'instant':'smooth'})
})
choose(1)
const model=$('.nav-model'),list=$('.nav-scroll'),rolling=$('#bar-play')
function navMode(active){
 model.classList.toggle('is-floating',active)
 $$('[data-float]').forEach(b=>b.setAttribute('aria-pressed',!!+b.dataset.float===active))
 $('.bar-note').textContent=active?'用一层薄玻璃把搜索和新增收在一起，留出完整的一行给消息。':'平铺时，标题和操作共用一条实色顶栏，分隔线划出列表的起点。'
}
$$('[data-float]').forEach(b=>b.onclick=()=>navMode(!!+b.dataset.float))
rolling.onclick=()=>list.scrollTo({top:list.scrollTop>list.scrollHeight-list.clientHeight-3?0:list.scrollHeight,behavior:rm.matches?'instant':'smooth'})
list.onscroll=()=>{$('span',rolling).textContent=list.scrollTop>list.scrollHeight-list.clientHeight-3?'回到开头':'滚动列表'}
function railInit(rail){
 const indices=$$('button',rail.previousElementSibling),frames=$$('figure',rail)
 let selected=-1
 function currentPage(){
  if(innerWidth>760)return
  const d=frames.map(e=>Math.abs(e.getBoundingClientRect().left+e.clientWidth/2-innerWidth/2)),cur=d.indexOf(Math.min(...d))
  if(selected===cur)return
  selected=cur
  indices.forEach((b,i)=>b.setAttribute('aria-pressed',i===cur))
  frames.forEach((f,i)=>f.classList.toggle('in-view',i===cur))
 }
 indices.forEach((b,i)=>b.onclick=()=>{
  rail.scrollTo({left:rail.scrollLeft+frames[i].getBoundingClientRect().left+frames[i].clientWidth/2-innerWidth/2,behavior:rm.matches?'instant':'smooth'})
 })
 rail.addEventListener('scroll',currentPage,{passive:true})
 window.addEventListener('resize',currentPage);currentPage()
}
$$('.screens').forEach(railInit)

$$('[data-ver]').forEach(b=>b.onclick=()=>{const area=$('.compare');area.classList.toggle('original',b.dataset.ver==='old');area.classList.toggle('silhouette',b.dataset.ver==='silhouette');$$('[data-ver]').forEach(c=>c.setAttribute('aria-pressed',c===b));let r=$('.service-sample');r.classList.remove('changed');void r.offsetWidth;r.classList.add('changed')})
const mat=$('#material'),angle=$('#angle'),mode=$('#light-mode')
function light(){let x=Number(angle.value);mat.style.setProperty('--lx',x+'%');mat.style.setProperty('--dx',((50-x)*.22)+'px');mat.style.setProperty('--metalshine',(110-1.2*x)+'%');mat.style.setProperty('--beam',x+'%')}
angle.oninput=light;light()
mode.onclick=()=>{let off=mat.classList.toggle('flat');mode.setAttribute('aria-pressed',!off);mode.textContent=off?'光影关闭':'光影开启';angle.disabled=off}
$('.china').onclick=()=>{let b=$('.china');b.classList.add('pressed');setTimeout(()=>b.classList.remove('pressed'),170)}
const nav=$('#contents'),dock=$('#dock')
$$('.menu').forEach(b=>b.onclick=()=>{nav.showModal();b.setAttribute('aria-expanded',true)})
$$('dialog').forEach(d=>d.addEventListener('click',ev=>{if(ev.target===d)d.close()}))
nav.onclose=()=>$$('.menu').forEach(b=>b.setAttribute('aria-expanded',false))
$$('button,a',nav).forEach(a=>a.onclick=()=>nav.close())
const sections=$$('#dock nav a').map(a=>$(a.hash))
let queued=false,currentSection=null
function updateNav(){queued=false;let y=window.scrollY;let active=sections.filter(a=>a.getBoundingClientRect().top<innerHeight*.32).pop()
 dock.classList.toggle('active',y>Math.min(innerHeight*.64,$('#top').offsetHeight-64));dock.inert=!dock.classList.contains('active')
 if(currentSection!==active){
  currentSection=active
  $$('#dock nav a,#contents nav a').forEach(a=>{if(active&&a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
 }
 $('#progress').style.transform='scaleX('+Math.min(1,y/(document.documentElement.scrollHeight-innerHeight))+')'
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(updateNav)}}window.addEventListener('scroll',schedule,{passive:true});updateNav()
const hero=$('.hero')
hero.onpointermove=e=>{if(rm.matches||e.pointerType!=='mouse')return;hero.style.setProperty('--x',((e.clientX/innerWidth-.5)*13)+'px');hero.style.setProperty('--y',((e.clientY/innerHeight-.5)*9)+'px')}
const v=$('.voice'),chip=$('img',v),shine=$('.spark',v),waves=$$('.ring',v),play=$('#replay')
let held=false,playTimer,offTimer,handles=[]
function cancel(){for(const a of handles)a.cancel();handles=[];clearTimeout(playTimer);clearTimeout(offTimer)}
function key(el,f,d,e='ease-out',delay=0){handles.push(el.animate(f,{duration:d,easing:e,fill:'forwards',delay}))}
function press(){
 const size=getComputedStyle(chip).transform,al=getComputedStyle(shine).opacity;cancel();held=true
 if(!rm.matches)key(chip,[{transform:size},{transform:'translateY(2.5%) scale(.94)'}],100)
 key(shine,[{opacity:al},{opacity:1}],100)
}
function release(){if(!held)return;held=false
 const size=getComputedStyle(chip).transform,al=getComputedStyle(shine).opacity;cancel()
 if(!rm.matches){
 key(chip,[{transform:size,offset:0,easing:'cubic-bezier(.18,.67,.3,1)'},{transform:'translateY(-.6%) scale(1.025)',offset:180/420,easing:'ease-in-out'},{transform:'scale(1)',offset:1}],420,'linear')
 waves.forEach((w,i)=>key(w,[{transform:'scale(.92)',opacity:0},{transform:'scale(1.1)',opacity:.84-i*.27,offset:.18},{transform:'scale('+(2.06-i*.35)+')',opacity:0}],620-i*90,'cubic-bezier(.2,.45,.37,1)',90*i))
 }key(shine,[{opacity:al},{opacity:.02}],rm.matches?170:620)
 offTimer=setTimeout(()=>{cancel();play.lastChild.textContent='再次播放'},740)
}
v.onpointerdown=e=>{if(e.button!==0)return;v.setPointerCapture(e.pointerId);press()}
v.onpointerup=v.onpointercancel=v.onlostpointercapture=release
v.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)press()}}
v.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release()}}
v.onblur=release;play.onclick=()=>{press();play.lastChild.textContent='正在播放';playTimer=setTimeout(release,100)}
const modal=$('#zoom'),preview=$('.zoom-screen'),screens=$$('.screen')
// Start decoding the three screens before the gallery is visible, including
// the two offscreen slides on mobile. Keep them out of the hero's request queue.
const galleryImages=$$('.screens img')
function usePng(img){
 const path=img.getAttribute('src')
 if(path.endsWith('.webp'))img.src=path.replace(/(?:\.full)?\.webp$/,'.png')
}
function fallbackFrame(e){usePng(e.currentTarget)}
// Only images with matching lossless PNGs have this fallback.
const losslessAssets=$$('img[src^="assets/foil"], img[src="assets/sun.webp"], img[src="assets/logo.webp"]')
galleryImages.concat(losslessAssets).forEach(img=>{
 img.addEventListener('error',fallbackFrame)
 if(img.complete&&!img.naturalWidth)usePng(img)
})
let warmed=false
function warmGallery(){
 if(warmed)return
 warmed=true
 galleryObserver.disconnect()
 galleryImages.forEach(img=>{
  img.loading='eager'
  img.decode?.().catch(()=>{})
 })
}
const galleryObserver=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting))warmGallery()
},{rootMargin:'0px 0px 3200px 0px'})
galleryObserver.observe($('#screens'))
// A direct jump to the last section may skip the observer's lead time.
$$('a[href="#screens"]').forEach(link=>{
 for(const event of ['pointerenter','focus','click'])link.addEventListener(event,warmGallery,{once:true})
})
const zoomSlides=new Map()
function getSlide(src){
 const proof=$('.proof',src),key=proof.src
 if(!zoomSlides.has(key)){
  const slide=($('.home-frame',src)||proof).cloneNode(true)
  const image=slide.matches('img')?slide:$('.proof',slide)
  image.addEventListener('error',fallbackFrame)
  image.loading='eager'
  const rail=$('.home-rail',slide)
  if(rail){
   $('img',rail).addEventListener('error',fallbackFrame)
   bindRail(rail)
  }
  zoomSlides.set(key,slide)
 }
 return zoomSlides.get(key)
}
// Keep the preview visible until the lossless copy has decoded.
const loadingFull=new WeakSet()
async function enhanceDetail(){
 const image=$('.proof',preview)
 if(!image||loadingFull.has(image))return
 const path=image.getAttribute('src')
 if(!path.endsWith('.webp')||path.endsWith('.full.webp'))return
 loadingFull.add(image)
 try{
  for(const suffix of ['.full.webp','.png']){
   const full=new Image()
   full.src=path.replace(/\.webp$/,suffix)
   try{await full.decode()}catch{continue}
   image.src=full.getAttribute('src')
   break
  }
 }finally{loadingFull.delete(image)}
}
let activeScreen=0,focusStart=null,enlarged=false
const magnify=$('.magnify')
function setScale(on,cx=.5,cy=.44){
 enlarged=on
 if(on)enhanceDetail()
 preview.classList.toggle('detail',on)
 magnify.setAttribute('aria-pressed',on)
 magnify.textContent=on?'适屏':'放大'
 fit()
 preview.scrollTo({left:on?cx*preview.scrollWidth-preview.clientWidth/2:0,top:on?cy*preview.scrollHeight-preview.clientHeight/2:0,behavior:'instant'})
}
magnify.onclick=()=>setScale(!enlarged)
let drag,shifted=false
preview.onpointerdown=e=>{if(e.target.closest('.home-rail'))return;
 shifted=false
 if(!enlarged||e.pointerType==='touch')return
 drag=[e.clientX,e.clientY,preview.scrollLeft,preview.scrollTop]
 preview.setPointerCapture(e.pointerId)
}
preview.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 if(Math.abs(dx)+Math.abs(dy)>4)shifted=true
 preview.scrollLeft=drag[2]-dx
 preview.scrollTop=drag[3]-dy
}
preview.onlostpointercapture=preview.onpointercancel=preview.onpointerup=()=>drag=null
preview.onclick=e=>{
 if(shifted)return
 const r=preview.getBoundingClientRect()
 setScale(!enlarged,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
}
preview.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();setScale(!enlarged)}}
function fit(){schedule()}
function zoom(i){
 warmGallery()
 activeScreen=(i+screens.length)%screens.length
 const src=screens[activeScreen]
 $('.zoomtop strong').textContent='微光　/　'+src.dataset.title
 $('.zoomnav span').textContent=(activeScreen+1)+' / '+screens.length
 preview.replaceChildren(getSlide(src))
 const opening=!modal.open
 if(opening)modal.showModal()
 setScale(false)
 if(!activeScreen){
  const rail=$('.home-rail',preview)
  rail.scrollLeft=$('.home-rail',src).scrollLeft*rail.clientWidth/Math.max(1,$('.home-rail',src).clientWidth)
  track(rail)
 }
 if(opening&&!rm.matches)preview.animate([{opacity:.72},{opacity:1}],{duration:150,easing:'ease-out'})
}
screens.forEach((q,i)=>{q.onclick=()=>zoom(i);q.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();zoom(i)}};q.nextElementSibling.querySelector('h3').onclick=()=>zoom(i)})
$('.dismiss').onclick=()=>modal.close();$$('.zoomnav button').forEach((q,i)=>q.onclick=()=>zoom(activeScreen+(i?1:-1)))
modal.onkeydown=e=>{if(e.target.closest('.home-rail'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight')zoom(activeScreen+(e.key==='ArrowRight'?1:-1))}
preview.ontouchstart=e=>focusStart=e.touches[0].clientX;preview.ontouchend=e=>{let x=e.changedTouches[0].clientX-focusStart;if(!enlarged&&Math.abs(x)>50){shifted=true;zoom(activeScreen+(x<0?1:-1))}}
window.addEventListener('resize',fit);fit()


const riseList=$$('.origin-table>div,.senses article,.chromatics,.reel,.streets figure,.surfaces figure,.moment,.screens figure,.nav-model,.naming blockquote,.stages article,main h2:not(#concept)')
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  const el=entry.target
  observer.unobserve(el)
  if(rm.matches)continue
  if(el.matches('.screens figure')){
   if(innerWidth>760)el.animate([{opacity:.7},{opacity:1}],{duration:220,easing:'ease-out'})
   continue
  }
  const stagger=innerWidth>760?[...el.parentElement.children].indexOf(el)%5:0
  el.animate([{opacity:.24,translate:'0 21px'},{opacity:1,translate:'0 0'}],{duration:760,easing:'cubic-bezier(.19,.82,.26,1)',delay:stagger*62,fill:'backwards'})
 }
},{threshold:.08,rootMargin:'0px 0px -3% 0px'})
riseList.forEach(el=>observer.observe(el))
const plates=$$('.garden,.streets figure,.rain,.reel')
let pending=false
function depth(){
 pending=false
 if(rm.matches)return
 const y=Math.max(0,window.scrollY),h=hero.clientHeight
 if(y<h*1.2){
  hero.style.setProperty('--flight',Math.min(1,y/h));hero.style.setProperty('--sky-d',Math.min(y*.19,h*.2)+'px')
  hero.style.setProperty('--glass-d',Math.min(y*.15,h*.15)+'px')
  hero.style.setProperty('--sun-d',(y/h*14)+'%')
 }
 for(const el of plates){
  let r=el.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight)continue
  el.style.setProperty('--drift',((innerHeight-r.top)/(innerHeight+r.height)-.5)*5+'%')
 }
}
function watch(){if(!pending){pending=true;requestAnimationFrame(depth)}}
window.addEventListener('scroll',watch,{passive:true})
window.addEventListener('resize',watch);depth()


// 画廊和章节导览
$$('.show-gallery').forEach(b=>b.onclick=()=>{
 if(nav.open)nav.close()
 zoom(Number(b.dataset.first||0))
})
const reel=$('.reel'),strip=$('.reel-control'),slides=$$('.moment-card',reel),selectors=$$('[data-slide-to]'),auto=$('.reel-play')
let pos=0,ticking=!rm.matches,shown=false,touched=false,loop=null,hold=false,stamp=0,acc=0,progressFrame=0
function playLabel(){
 auto.setAttribute('aria-label',ticking?'暂停自动轮播':'播放自动轮播')
 auto.dataset.run=ticking?'true':'false'
}
function setCard(i){
 pos=(i+slides.length)%slides.length
 slides.forEach((n,j)=>{n.setAttribute('aria-hidden',j!==pos);n.tabIndex=j===pos?0:-1})
 selectors.forEach((n,j)=>{n.setAttribute('aria-pressed',j===pos)})
 acc=0;stamp=0;paint(0)
}
function paint(f){strip.style.setProperty('--fill',ticking?f:1)}
function tick(tm){
 if(!loop)return
 if(stamp)acc+=Math.max(0,Math.min(70,tm-stamp))
 stamp=tm;paint(acc/6300)
 if(acc>=6300)setCard(pos+1)
 loop=requestAnimationFrame(tick)
}
function cadence(){
 if(loop)cancelAnimationFrame(loop)
 loop=null;stamp=0;playLabel();paint(acc/6300)
 if(shown&&ticking&&!hold&&!modal.open&&!nav.open&&!document.hidden)loop=requestAnimationFrame(tick)
}
function present(i){ticking=false;setCard(i);cadence()}
auto.onclick=()=>{ticking=!ticking;hold=false;cadence()}
selectors.forEach((b,i)=>b.onclick=()=>present(i))
$$('.reel-skip button').forEach((b,i)=>b.onclick=()=>present(pos+(i?1:-1)))
new IntersectionObserver(es=>{shown=es[0].intersectionRatio>.3;cadence()},{threshold:[0,.3,.6]}).observe(reel)
document.addEventListener('visibilitychange',cadence)
for(let d of [modal,nav])new MutationObserver(cadence).observe(d,{attributes:true,attributeFilter:['open']})
rm.addEventListener('change',()=>{if(rm.matches)ticking=false;cadence()})
let tx,ty
reel.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;hold=true;cadence()},{passive:true})
reel.addEventListener('touchend',e=>{hold=false;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty
 if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){touched=true;present(pos+(dx<0?1:-1));setTimeout(()=>touched=false,420)}else cadence()
},{passive:true})
reel.ontouchcancel=()=>{hold=false;cadence()}
reel.onclick=e=>{if(touched)e.preventDefault()}
reel.onfocusin=e=>{if(e.target.matches(':focus-visible')){hold=true;cadence()}}
reel.onfocusout=()=>{hold=false;cadence()}
for(const n of [reel,strip])n.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();present(pos+(e.key==='ArrowRight'?1:-1))
  if(n===strip)selectors[pos].focus();else slides[pos].focus()
 }
}
setCard(0);cadence()


function matchSample(i){
 const pic=$('.place-'+i)
 $('.moment-card[data-slide="0"] .vista img').src=pic.src
 $('#screens figcaption p').textContent=[
  '常用服务取形于园窗。轻柔的声纹留在搜索框一侧。',
  '常用服务借云海取色。轻柔的声纹留在搜索框一侧。',
  '常用服务取色于花市。轻柔的声纹留在搜索框一侧。',
 '横滑常用服务，八枚线性图标依次展开。'
 ][i]
}


const layers=[
 ['云白铺在纸白上','有效不透明度约 79% · 模糊 62 px','把早餐摊的蒸汽白提亮，铺在纸白底色 #FAFAF8 上，保留一点温度。'],
 ['问候语旁的晨光','不透明度 26% · 模糊 44 px','取蒸汽里透出的杏色，让暖光从左侧边缘晕进来，避开文字中心。'],
 ['右上角的天光','不透明度 22% · 模糊 55 px','在右上角叠入一抹蓝，向搜索框渐隐，给正文留出干净的底色。']
]
const lights=$('#colors')
$$('[data-layer]').forEach((el,i)=>el.onclick=()=>{
 lights.dataset.light=i
 $$('[data-layer]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $$('.light-frames img').forEach((pic,j)=>pic.setAttribute('aria-hidden',j!==i))
 $$('.light-demo figcaption>*').forEach((n,j)=>n.textContent=layers[i][j])
})
$$('[data-layer]')[2].click()
function track(el){
 const extra=el.scrollWidth-el.clientWidth
 const indicator=el.nextElementSibling
 indicator.firstElementChild.style.transform='translateX('+(extra>0?Math.min(1,Math.max(0,el.scrollLeft/extra))*73.333:0)+'%)'
}
function bindRail(el){
 if(!el)return
 const phone=el.classList.contains('home-rail')
 let start=null,dx=0,stop=false,touch=false
 el.addEventListener('scroll',()=>track(el),{passive:true})
 el.ondragstart=e=>e.preventDefault()
 if(phone){
  for(const type of ['touchstart','touchend','touchcancel'])el.addEventListener(type,e=>e.stopPropagation(),{passive:true})
  el.addEventListener('keydown',e=>{
    e.stopPropagation()
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();el.scrollBy({left:(e.key==='ArrowLeft'?-1:1)*el.clientWidth*.42,behavior:rm.matches?'instant':'smooth'})}
  })
 }
 el.addEventListener('pointerdown',e=>{
  if(e.button!==0)return
  if(phone)e.stopPropagation()
  stop=false;touch=e.pointerType==='touch';dx=0
  start=[e.clientX,e.clientY,el.scrollLeft]
 })
 el.addEventListener('pointermove',e=>{
  if(!start)return
  dx=e.clientX-start[0]
  if(Math.abs(dx)>5&&Math.abs(dx)>Math.abs(e.clientY-start[1]))stop=true
  if(touch||!stop||el.scrollWidth<=el.clientWidth+1)return
  if(!el.hasPointerCapture(e.pointerId))el.setPointerCapture(e.pointerId)
  el.classList.add('moving');el.scrollLeft=start[2]-dx
 })
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
    el.classList.remove('moving');start=null
    if(e.type==='pointercancel')stop=true
 }
 el.addEventListener('click',e=>{if(stop||phone){e.preventDefault();e.stopPropagation()}},true)
 el.onpointerleave=e=>{if(!stop&&!touch)start=null}
 track(el)
}
const strips=[$('#switcher'),$('.services'),$('.home-rail')]
strips.forEach(bindRail)
function resetStrips(){strips.forEach(el=>{el.scrollLeft=0;track(el)})}
window.addEventListener('resize',()=>strips.forEach(track))

// Start downloading scenic backgrounds just before their sections enter view.
const scenery = new IntersectionObserver((entries, observer) => {
 for (const {isIntersecting, target} of entries) {
  if (!isIntersecting) continue
  target.removeAttribute('data-defer-bg')
  observer.unobserve(target)
 }
}, { rootMargin:'1100px 0px' })
$$('[data-defer-bg]').forEach(el=>scenery.observe(el))
