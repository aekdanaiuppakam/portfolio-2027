
const src={"berry":"images/berry.webp","bev3":"images/bev3.webp","december":"images/december.webp","frame":"images/frame.webp","greeting":"images/greeting.webp","holiday":"images/holiday.webp","mat1":"images/mat1.webp","mat2":"images/mat2.webp","mat3":"images/mat3.webp","meadow":"images/meadow.webp","merry":"images/merry.webp","moss":"images/moss.webp","pix10":"images/pix10.webp","pix11":"images/pix11.webp","pix12":"images/pix12.webp","pix14":"images/pix14.webp","pix15":"images/pix15.webp","pix4":"images/pix4.webp","pix5":"images/pix5.webp","pix6":"images/pix6.webp","pix7":"images/pix7.webp","pix8":"images/pix8.webp","pix9":"images/pix9.webp","portrait":"images/portrait.webp","santa":"images/santa.webp","teaField":"images/teaField.webp","thai0":"images/thai0.webp","thai2":"images/thai2.webp","thai3":"images/thai3.webp","wish0":"images/wish0.webp","wish1":"images/wish1.webp","wish2":"images/wish2.webp","wish3":"images/wish3.webp","wish4":"images/wish4.webp","wish5":"images/wish5.webp","wish6":"images/wish6.webp","wish7":"images/wish7.webp"},thumb={"berry":"images/preview-berry.webp","december":"images/preview-december.webp","greeting":"images/preview-greeting.webp","holiday":"images/preview-holiday.webp","mat1":"images/preview-mat1.webp","mat2":"images/preview-mat2.webp","mat3":"images/preview-mat3.webp","meadow":"images/preview-meadow.webp","merry":"images/preview-merry.webp","moss":"images/preview-moss.webp","pix10":"images/preview-pix10.webp","pix11":"images/preview-pix11.webp","pix12":"images/preview-pix12.webp","pix14":"images/preview-pix14.webp","pix15":"images/preview-pix15.webp","pix4":"images/preview-pix4.webp","pix5":"images/preview-pix5.webp","pix6":"images/preview-pix6.webp","pix7":"images/preview-pix7.webp","pix8":"images/preview-pix8.webp","pix9":"images/preview-pix9.webp","santa":"images/preview-santa.webp","teaField":"images/preview-teaField.webp","thai0":"images/preview-thai0.webp","thai2":"images/preview-thai2.webp","thai3":"images/preview-thai3.webp","wish0":"images/preview-wish0.webp","wish1":"images/preview-wish1.webp","wish2":"images/preview-wish2.webp","wish3":"images/preview-wish3.webp","wish4":"images/preview-wish4.webp","wish5":"images/preview-wish5.webp","wish6":"images/preview-wish6.webp","wish7":"images/preview-wish7.webp"};
const data=[
['Matcha Times','matcha',['moss','meadow','berry','teaField','december','santa','holiday','merry','greeting','mat2','mat1','mat3','wish0','wish7','wish6','wish5','wish4','wish3','wish2','wish1'],['Every Time Is Matcha Times','Matcha in the Meadow','Strawberry & Fresh Milk','Tea Harvest','December in Green','Welcome Winter','Winter Holiday','Merry Matcha Christmas','Merry Christmas','Matcha Mango Latte','Every Time Is Matcha Times — Type','Matcha Drip','Wish List','Ice Pure Matcha','Matcha Latte','Matcha Strawberry','Mango Latte','Red Bean Matcha Latte','Matcha Chocolate Latte','Matcha Yuzu Lemonade Soda'],'ลากโปสเตอร์เพื่อสลับภาพ'],
['Thai Stick','thai',['thai2','thai3','thai0'],['Flowered with Purpose','Mindful Cultivation','Trop Cherry BX1'],'เลื่อนเมาส์เพื่อเล่นกับแสง'],
['Pixels CCTV','pixels',['pix9','pix12','pix4','pix11','pix10','pix14','pix15','pix6','pix7','pix5','pix8'],['Night Vision','24-Hour Color','AI Notify','Camera Placement','Wi-Fi 6','AI Motion Tracking','Home & Family','Remote Monitoring','Expandable System','5MP Video & Audio','Installment Plan'],'ชี้บนภาพเพื่อขยายรายละเอียด']
];
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),el=(n,c)=>{const b=document.createElement(n);b.className=c;return b};
const dlg=$('dialog'),pic=$('#heroImage'),scene=$('.scene'),lens=$('.lens'),letters=$$('.logo g'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),cards=[],covers=[0,0,0];
let moving=!reduced.matches,brand=0,slide=0,drag=null,all=false,shuffleId=0;
function burst(n,r1,r2){const a=Array.from({length:2*n},(_,i)=>{const r=i%2?r1:r2,t=i*Math.PI/n;return [(Math.sin(t)*r).toFixed(2),(-Math.cos(t)*r).toFixed(2)]});return 'M'+a.join('L')+'Z'}
$('#flower').setAttribute('d',burst(13,19,25));
$('.seal path').setAttribute('d',burst(17,50,60));
function anim(item,frames,dur,delay=0,easing='cubic-bezier(.2,.75,.2,1)'){
 if(!moving)return;
 return item.animate(frames,{duration:dur,delay,easing,fill:'backwards'})
}
function resetType(){letters.forEach(g=>g.style.transform='');$('#eyes').removeAttribute('transform')}
function motion(on){
 moving=on;document.body.classList.toggle('off',!on);$('#motion').setAttribute('aria-checked',on);
 if(!moving){document.getAnimations().forEach(a=>a.cancel());resetType();$$('.paper,.jumbo text').forEach(g=>g.style.transform='');$$('.paper').forEach(g=>{g.style.removeProperty('--rx');g.style.removeProperty('--ry')})}
}
try{if(!reduced.matches&&localStorage.getItem('mark:motion')==='off')moving=false}catch{}
motion(moving);$('#motion').onclick=()=>{motion(!moving);if(moving&&!all)wave();try{localStorage.setItem('mark:motion',moving?'on':'off')}catch{}};reduced.onchange=()=>motion(!reduced.matches);
function wave(){
 letters.forEach((g,i)=>anim(g,[{transform:'translateY(0)'},{transform:'translateY(-6%) scale(.93,1.09) rotate(-3deg)',offset:.36},{transform:'translateY(2%) scale(1.04,.93)',offset:.7},{transform:'none'}],510,i*50))
}
function point(e){
 if(!moving||dlg.open)return;
 const q=$('.face').getBoundingClientRect(),t=Math.atan2(e.clientY-q.y-q.height/2,e.clientX-q.x-q.width/2);
 $('#eyes').setAttribute('transform','translate('+Math.cos(t)*2+' '+Math.sin(t)*3+')');
 if(all||document.body.classList.contains('editing'))return;
 const h=$('.hero').getBoundingClientRect(),x=(e.clientX-h.x)/h.width,y=(e.clientY-h.y)/h.height;
 letters.forEach((g,i)=>{
 const d=x-[.07,.2,.333,.465,.60,.735,.87,.97][i],s=Math.exp(-d*d*75)*Math.max(0,1-Math.abs(y-.5)*1.45);
 g.style.transition='transform .32s cubic-bezier(.17,1.45,.35,1)';
 g.style.transform='translateY('+(y-.55)*s*21+'%) rotate('+d*s*85+'deg) scale('+(1-s*.085)+','+(1+s*.14)+')';
 })
}
document.addEventListener('pointermove',point);document.documentElement.onpointerleave=resetType;document.addEventListener('pointerup',e=>{if(e.pointerType==='touch')resetType()});
$('.hero').onclick=wave;
const briefs=[
'จากใบชาในไร่ถึงลายมัทฉะในแก้ว ผมใช้สีเขียวเชื่อมภาพทั้งชุดเข้าด้วยกัน แล้วจับคู่กับสีแดงและแสงสีทองในแคมเปญคริสต์มาส',
'โปสเตอร์ 3 แบบที่ใช้แสง เงา และพื้นที่ว่าง พาสายตาจากรูปทรงของต้นไปยังรายละเอียดของดอก',
'ภาพโฆษณาที่อธิบายการทำงานของกล้องด้วยเหตุการณ์ในชีวิตประจำวัน ตั้งแต่การเลือกจุดติดตั้งไปจนถึงการดูภาพตอนกลางคืน'
];
const sets=[
 ['forest','moss','thai2','pix9'],
 ['wine','december','thai3','pix15'],
 ['lake','meadow','thai0','pix12'],
 ['forest','teaField','thai2','pix14'],
 ['wine','merry','thai3','pix10'],
 ['lake','berry','thai0','pix4'],
 ['forest','mat2','thai2','pix5'],
 ['wine','holiday','thai3','pix15'],
 ['lake','santa','thai0','pix12']
];
let edition=0;
const coverNumber=i=>data[i][2].indexOf(sets[edition][i+1]);
function theme(){
 document.body.dataset.palette=sets[edition][0];
 $('meta[name=theme-color]').content=getComputedStyle(document.body).getPropertyValue('--paper').trim();
}
function cover(i,j){const img=cards[i].querySelector('img');covers[i]=j;img.src=thumb[data[i][2][j]];img.alt=data[i][3][j]}
data.forEach(([name,style,items,titles],i)=>{
 const b=el('button','art');b.innerHTML='<span class="paper"><span class="front"><img></span><span class="label"><b>0'+(i+1)+'</b>'+name+'<svg><use href="#diag"/></svg></span></span>';
 const paper=b.firstChild;paper.firstChild.style.aspectRatio=['3/4','2480/3508','1'][i];cards.push(b);cover(i,coverNumber(i));b.onclick=()=>open(i,covers[i]);
 b.onpointermove=e=>{if(!moving||e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();paper.style.setProperty('--rx',-( (e.clientY-r.y)/r.height-.5)*17+'deg');paper.style.setProperty('--ry',((e.clientX-r.x)/r.width-.5)*19+'deg')};
 b.onpointerleave=()=>{paper.style.setProperty('--rx','0deg');paper.style.setProperty('--ry','0deg')};
 $('.cards').append(b);
 anim(paper,[{transform:'translateY(65px) rotate(9deg)',opacity:0},{transform:'none',opacity:1}],630,150+90*i);
 const line=el('div','line');line.innerHTML='<strong>'+name+'</strong><small>'+items.length+' pieces</small>';const group=el('div','collection'),album=el('div','collection seriesgroup');
 const brief=el('p','brief');brief.textContent=briefs[i];line.tabIndex=-1;

 const winter=el('div','collection winter'),studio=el('div','collection prints');
 items.forEach((k,j)=>{const t=el('button',''),img=el('img',''),s=el('span','');if(i===1||i===2||j<4){img.width=i===1?2480:i===2?1040:1013;img.height=i===1?3508:i===2?1040:1350;}img.loading='lazy';img.decoding='async';img.src=thumb[k];img.alt='';s.textContent=titles[j];t.setAttribute('aria-label',name+' — '+titles[j]);t.append(img,s);t.onclick=()=>open(i,j);
   const section=i!==0||j<4?group:j<9?winter:j<13?studio:album;section.append(t);
 });
 $('.index').append(line,brief);
 if(i!==0)$('.index').append(group);
 else {
 const chapters=[['From leaf to cup',group],['Winter campaign',winter],['Posters & menu',studio]];
 for(const [label,section] of chapters){
 const heading=el('h2','chapter');heading.textContent=label;
 $('.index').append(heading,section);
 }
 }
 if(i===0){
 const sw=el('button','series');sw.innerHTML='<span>Wish List &nbsp; / &nbsp; ดูเมนูทั้ง 7 รส</span><svg viewBox="0 0 20 20"><path d="M0 10h20M10 0v20" stroke="currentColor" stroke-width="2"/></svg>';
 sw.setAttribute('aria-expanded','false');sw.setAttribute('aria-controls','album');album.id='album';album.hidden=true;sw.onclick=()=>{album.hidden=!album.hidden;sw.setAttribute('aria-expanded',!album.hidden);sw.firstChild.textContent=album.hidden?'Wish List  /  ดูเมนูทั้ง 7 รส':'Wish List  /  ย่อชุดเมนู'};$('.index').append(sw,album)
 }
});
$('#shuffle').onclick=()=>{
 edition=(edition+1)%sets.length;theme();const id=++shuffleId;wave();anim($('.seal'),[{transform:'rotate(0)'},{transform:'rotate(180deg)'}],660);
 cards.forEach((b,i)=>{const paper=b.firstChild;paper.getAnimations().filter(a=>a instanceof Animation && !('transitionProperty' in a)).forEach(a=>a.cancel());
 const j=coverNumber(i);
 const change=()=>{if(id!==shuffleId)return;cover(i,j);anim(paper,[{transform:'perspective(900px) rotateY(90deg) translateY(-15%)'},{transform:'perspective(900px) rotateY(-10deg) translateY(3%)',offset:.74},{transform:'none'}],400)};
 const a=anim(paper,[{transform:'none'},{transform:'perspective(900px) rotateY(-90deg) translateY(-15%)'}],210,70*i,'ease-in');
 if(a)a.onfinish=a.oncancel=change;else change();
 })
}
function hideLens(){lens.style.display='none'}
function open(i,j,restore=false){
 edit(false);clearTrail();
 if(!dlg.open&&!restore)history.pushState({gallery:true,returnTo:location.hash||'#home'},'',location.href);
 brand=i;const [name,style,items,titles,hint]=data[i];
 dlg.className=style;pic.setAttribute('aria-pressed',false);$('#brandtitle').textContent=name;$('.hint').textContent=matchMedia('(pointer:coarse)').matches||innerWidth<=700?['ปัดเปลี่ยนภาพ · แตะเพื่อดูภาพเดี่ยว','ลากนิ้วเล่นแสง · ปัดเพื่อเปลี่ยนภาพ','กดค้างเพื่อขยาย · ปัดเพื่อเปลี่ยนภาพ'][i]:hint;
 $$('.jumbo text').forEach((t,k)=>{t.textContent=name.split(' ')[k].toUpperCase();t.style.transform='';anim(t,[{transform:'translateY('+(k?60:-60)+'%)'},{transform:'none'}],630,k*60)});
 scene.style.removeProperty('--mx');scene.style.removeProperty('--my');
 if(!dlg.open)dlg.showModal();show(j,0)
}
function show(j,dir){
 const [name,style,items,titles]=data[brand];slide=(j+items.length)%items.length;dlg.classList.toggle("festive",brand===0&&slide>=4&&slide<9);hideLens();drag=null;
 pic.getAnimations().forEach(a=>a.cancel());pic.style.transform='';pic.src=src[items[slide]];pic.alt=name+' — '+titles[slide]+' '+(imgNotes[items[slide]]||'โปสเตอร์เมนูชุด Wish List');pic.setAttribute('aria-label',pic.alt+' สลับการดูภาพเดี่ยว');
 $('.caption h2').textContent=titles[slide];$('.count span').textContent=String(slide+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');
 if(!brand){[$('.left img'),$('.right img')].forEach((a,k)=>{a.src=thumb[items[(slide+(k?1:-1)+items.length)%items.length]];anim(a,[{transform:'scale(.77)'},{transform:'scale(1)'}],480)})}
 history.replaceState({...history.state,brand,slide},'','#view/'+style+'/'+items[slide]);
 document.title=titles[slide]+' — '+name+' / Aekdanai Uppakam';
 const start=brand===0?'translateX('+dir*42+'%) rotate('+(dir||1)*12+'deg) scale(.79)':brand===1?'translateY(4%) scale(.94)':'translateX('+dir*8+'%)';
 anim(pic,[{transform:start,opacity:.12,clipPath:brand===2?'inset(0 0 94% 0)':'inset(0)'},{transform:'none',opacity:1,clipPath:'inset(0)'}],brand===1?700:450);
}
function next(d){show(slide+d,d)}
$('#next').onclick=$('.right').onclick=()=>next(1);$('#prev').onclick=$('.left').onclick=()=>next(-1);
$('#nextBrand').onclick=()=>open((brand+1)%3,0);
function closeGallery(){if(history.state?.gallery)history.back();else{history.replaceState(null,'','#work/'+data[brand][1]);route()}}
$('#leave').onclick=closeGallery;dlg.oncancel=e=>{e.preventDefault();closeGallery()};dlg.onclose=()=>{hideLens();drag=null;resetType()};
document.addEventListener('keydown',e=>{if(!dlg.open)return;if(e.key==='ArrowLeft')next(-1);if(e.key==='ArrowRight')next(1)});
scene.oncontextmenu=e=>{if(e.pointerType==='touch'||brand===2)e.preventDefault()};
scene.onpointerdown=e=>{if(e.target.closest('button')||e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId,photo:e.target===pic};scene.setPointerCapture(e.pointerId);hideLens();
 if(brand===2&&drag.photo&&e.pointerType!=='mouse'&&!dlg.classList.contains('zoom')){
 const down=drag;setTimeout(()=>{if(drag===down&&!down.moved){drag.lens=true;pic.style.transform='';scene.onpointermove(e)}},270)
 }};
function toggleZoom(){hideLens();pic.setAttribute('aria-pressed',dlg.classList.toggle('zoom'))}
pic.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleZoom()}};
scene.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,photo=drag.photo,wasLens=drag.lens;drag=null;pic.style.transform='';hideLens();if(wasLens)return;if(Math.abs(dx)>43&&Math.abs(dx)>Math.abs(dy))next(dx<0?1:-1);else if(photo&&Math.hypot(dx,dy)<9)toggleZoom()};
scene.onpointercancel=()=>{drag=null;pic.style.transform='';hideLens()};
scene.onpointerleave=hideLens;
scene.onpointermove=e=>{
 const r=scene.getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;
 if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9)drag.moved=true;
 if(moving){
 scene.style.setProperty('--mx',100*x/r.width+'%');scene.style.setProperty('--my',100*y/r.height+'%');
 if(!brand)$$('.jumbo text').forEach((t,k)=>t.style.transform='translateX('+(x/r.width-.5)*(k?-6:6)+'%)');
 if(drag&&!drag.lens){const dx=e.clientX-drag.x;pic.style.transform='translateX('+dx*.52+'px) rotate('+(brand?0:dx*.04)+'deg)'}
 }
 if(brand!==2||(!drag?.lens&&(drag||e.pointerType!=='mouse'))||dlg.classList.contains('zoom'))return hideLens();
 const a=pic.getBoundingClientRect(),u=e.clientX-a.x,v=e.clientY-a.y;
 if(u<0||u>a.width||v<0||v>a.height)return hideLens();
 lens.style.display='block';lens.style.left=x+'px';lens.style.top=(drag?.lens?Math.max(60,y-78):y)+'px';if(lens.dataset.k!==String(slide)){lens.style.backgroundImage='url('+pic.src+')';lens.dataset.k=slide}lens.style.backgroundSize=a.width*2+'px '+a.height*2+'px';lens.style.backgroundPosition=(lens.clientWidth/2-u*2)+'px '+(lens.clientHeight/2-v*2)+'px';
};
const total=data.reduce((n,w)=>n+w[2].length,0);
$('#toggle sup').textContent=total;$('.index sup').textContent='('+total+')';
const board=$('#board'),tray=$('#tray'),cue=$('#cue');
const deck=['meadow','pix12','thai0','berry','pix14','december','thai3','pix11','holiday','pix9','thai2','teaField','merry'];
let ticks=0,lastPt=null,lastStamp=0,miles=0;
function clearTrail(){lastPt=null;miles=0;$$('.trail').forEach(t=>t.remove())}
function flick(e){
 if(!moving||all||dlg.open||!tray.hidden||!e.target.closest('.hero,.studio')||e.target.closest('button,header')||(!e.target.closest('.hero')&&e.pointerType!=='mouse')){
 lastPt=null;miles=0;return
 }
 const t=e.timeStamp,x=e.clientX,y=e.clientY,prev=lastPt;lastPt={t,x,y};
 if(!prev||t-prev.t>110){miles=0;return}
 const d=Math.hypot(x-prev.x,y-prev.y),touch=e.pointerType==='touch',v=d/Math.max(t-prev.t,5);
 if(v<(touch?.32:.66)){miles*=.65;return}
 miles+=d;
 if(miles<(touch?58:Math.min(135,innerWidth*.1))||t-lastStamp<86)return;
 miles=0;lastStamp=t;
 const shown=$$('.trail');if(shown.length>=(touch?2:3))shown[0].remove();
 const mark=el('div','trail'),img=el('img','');img.src=thumb[deck[ticks%deck.length]];img.alt='';mark.setAttribute('aria-hidden','true');mark.append(img);document.body.append(mark);
 const a=[-13,8,-5,14][ticks++%4],dx=Math.sign(x-prev.x);
 mark.style.left=(x-dx*(touch?18:35))+'px';mark.style.top=y+'px';
 const an=anim(mark,[{transform:'translate(-50%,-45%) scale(.56) rotate(0)',opacity:0},{transform:'translate(-50%,-55%) scale(1) rotate('+a+'deg)',opacity:1,offset:.2},{transform:'translate(-50%,-61%) scale(.96) rotate('+a+'deg)',opacity:.92,offset:.5},{transform:'translate(-50%,-79%) scale(.64) rotate('+(a*1.6)+'deg)',opacity:0}],570,0,'linear');
 an.oncancel=an.onfinish=()=>mark.remove();
}
document.addEventListener('pointermove',flick,{passive:true});
window.addEventListener('blur',clearTrail);
document.addEventListener('pointerdown',clearTrail,{passive:true});
const sticker=(body)=>'<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const shapes=[
 ['ดอกไม้ยิ้ม',sticker('<path fill="#bd99ff" stroke="white" stroke-width="4" d="M35 21C34 -1 65 -2 66 20C83 6 104 31 85 45C108 53 94 83 74 75C76 100 47 104 41 84C26 104 1 80 17 64C-5 59 0 29 23 33Q17 12 35 21Z"/><circle cx="50" cy="51" r="24" fill="#ffe449" stroke="#251c23" stroke-width="2.6"/><path d="M43 41v8M56 41v8M37 55Q50 73 63 55" stroke="#251c23" fill="none" stroke-width="4"/>')],
 ['Matcha Mango Latte','<img class="glass" alt="" src="'+src.bev3+'">'],
 ['ประกายดาว',sticker('<path fill="#2846dc" stroke="#fff" stroke-width="4.5" d="M49 4Q53 40 92 39Q105 42 92 47Q59 54 61 92Q59 101 53 92Q44 60 11 65Q0 64 6 57Q42 44 41 9Q44 0 49 4Z"/><path d="M68 11Q78 10 80 2Q80 12 91 13Q82 16 80 26Q78 14 68 11" fill="#f74b24" stroke="white" stroke-width="2.7"/>')],
 ['ดวงตา',sticker('<path d="M5 50Q48 -9 95 50Q50 111 5 50Z" stroke="white" stroke-width="10" fill="#fff7d8"/><path d="M5 50Q48 -9 95 50Q50 111 5 50Z" stroke="#171714" stroke-width="4" fill="#fff7d8"/><circle cx="50" cy="50" r="26" fill="#49dacc" stroke="#171714" stroke-width="3"/><circle cx="50" cy="50" r="16"/><circle cx="58" cy="43" r="5.5" fill="white"/><path d="M27 27 20 16M47 20V7M68 25 74 13" stroke="white" stroke-width="9"/><path d="M27 27 20 16M47 20V7M68 25 74 13" stroke="#171714" stroke-width="4"/>')],
 ['หัวใจ',sticker('<path d="M44 30C30 -4 -9 17 9 53Q21 76 56 93Q106 41 92 19Q73 -6 44 30Z" fill="#f14529" stroke="white" stroke-width="5"/><path d="M14 38Q12 22 25 24" stroke="#ffcfcb" fill="none" stroke-width="5"/><path d="M60 49Q73 48 71 33Q76 45 85 43Q76 49 78 60Q71 48 60 49" fill="#ffe9c7"/>')],
 ['เส้นขยุกขยิก',sticker('<path d="M10 56Q51 -6 26 53C-4 122 91 -47 64 36Q40 112 80 53L92 39" fill="none" stroke="white" stroke-width="17"/><path d="M10 56Q51 -6 26 53C-4 122 91 -47 64 36Q40 112 80 53L92 39" fill="none" stroke="#f39618" stroke-width="10"/>')]
];
let stickers=[],past=[],active=null,timer;
const positions=[[.22,.245],[.77,.145],[.515,.38],[.84,.47]];
function hint(s){clearTimeout(timer);cue.hidden=false;cue.textContent=s;timer=setTimeout(()=>cue.hidden=true,3200)}
function update(){
 $('#meter').textContent=stickers.length+' / 4';$('#undo').disabled=!past.length;$('#clear').disabled=!stickers.length;
 board.querySelectorAll('.decal').forEach(b=>b.disabled=tray.hidden);
}
function edit(on){
 if(active)cancelDrag();
 clearTrail();resetType();tray.hidden=!on;document.body.classList.toggle('editing',on);$('#play').setAttribute('aria-pressed',String(on));
 if(on)hint('ลากหรือแตะเพื่อแปะ · แตะที่รูปเพื่อหมุน');else clearTimeout(timer);
 update()
}
$('#play').onclick=()=>{window.scrollTo(0,0);edit(tray.hidden)};$('#done').onclick=()=>{edit(false);$('#play').focus({preventScroll:true})};
function remember(){past.push(stickers.map(o=>({...o})));if(past.length>24)past.shift()}
function place(node,o){
 node.style.left=(o.x*100)+'%';node.style.top=(o.y*100)+'%';node.style.setProperty('--angle',o.r+'deg')
}
function fit(){
 const bottom=$('.studio').getBoundingClientRect().bottom-$('.page').getBoundingClientRect().top;
 if(!all)board.style.height=Math.max(300,bottom)+'px'
}
fit();window.addEventListener('resize',fit);new ResizeObserver(fit).observe($('.studio'));
function piece(o,i){
 const b=el('button','decal');b.innerHTML=shapes[o.type][1];b.setAttribute('aria-label',shapes[o.type][0]+' แตะเพื่อหมุน หรือลากเพื่อย้าย');place(b,o);
 b.onpointerdown=e=>startDrag(e,o.type,i);b.onclick=e=>{if(!e.detail)rotate(i)};
 b.onkeydown=e=>{
 if(['Delete','Backspace'].includes(e.key)){e.preventDefault();remember();stickers.splice(i,1);render();return}
 const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(step){e.preventDefault();if(!e.repeat)remember();const p=stickers[i];p.x=Math.min(.9,Math.max(.1,p.x+step[0]*.02));p.y=Math.min(.9,Math.max(.16,p.y+step[1]*.02));place(b,p);update()}
 };
 return b
}
function render(){board.replaceChildren(...stickers.map(piece));update()}
function rotate(i){if(!stickers[i])return;remember();stickers[i].r+=24;place(board.children[i],stickers[i]);update()}
function add(type,xy){
 if(stickers.length>=4){hint('ครบ 4 ชิ้นแล้ว · ลากสติกเกอร์กลับถาดเพื่อลบ');return}
 remember();const spot=positions.find(([x,y])=>stickers.every(o=>Math.hypot(o.x-x,o.y-y)>.13))||positions[stickers.length];
 const o={type,x:spot[0],y:spot[1],r:[-12,12,7,-8][stickers.length],...xy};stickers.push(o);render();
 anim(board.lastChild,[{transform:'scale(.55)'},{transform:'scale(1.13)',offset:.7},{transform:'scale(1)'}],300);
 if(stickers.length===1)hint('ลากย้ายได้ · ลากกลับถาดเพื่อลบ')
}
function startDrag(e,k,i){
 if(active||e.button!==0||tray.hidden)return;
 const b=e.currentTarget,r=b.getBoundingClientRect();b.setPointerCapture(e.pointerId);
 active={id:e.pointerId,k,i,x:e.clientX,y:e.clientY,ox:i<0?0:r.left+r.width/2-e.clientX,oy:i<0?0:r.top+r.height/2-e.clientY,b}
}
function moveDrag(e){
 const d=active;if(!d||e.pointerId!==d.id)return;
 if(!d.ghost){
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<5)return;
 if(d.i===-1&&stickers.length>=4){hint('ครบ 4 ชิ้นแล้ว · ลากกลับถาดเพื่อลบ');active=null;return}
 const ghost=d.ghost=el('div','decal dragging');ghost.innerHTML=shapes[d.k][1];ghost.style.cssText='position:fixed;pointer-events:none;z-index:12;--angle:'+(d.i<0?-8:stickers[d.i].r)+'deg';document.body.append(ghost);
 if(d.i>=0)d.b.style.opacity='.18';cue.hidden=true
 }
 d.ghost.style.left=e.clientX+d.ox+'px';d.ghost.style.top=e.clientY+d.oy+'px';
}
function cancelDrag(){if(active){active.b.style.opacity='';active.ghost?.remove();active=null}}
function release(e){
 const d=active;if(!d||e.pointerId!==d.id)return;
 const r=board.getBoundingClientRect(),t=tray.getBoundingClientRect(),pad=(d.ghost?.offsetWidth||65)/2;
 const over=e.clientY>=t.top-6&&e.clientX>=t.left-10&&e.clientX<=t.right+10;
 cancelDrag();
 if(!d.ghost){if(d.i<0)add(d.k);else rotate(d.i);return}
 if(over){if(d.i>=0){remember();stickers.splice(d.i,1);render()}return}
 const xy={x:Math.max(pad,Math.min(r.width-pad,e.clientX+d.ox-r.left))/r.width,y:Math.max($('header').offsetHeight+pad,Math.min(r.height-pad,e.clientY+d.oy-r.top))/r.height};
 if(d.i<0)add(d.k,xy);else{remember();Object.assign(stickers[d.i],xy);render()}
}
shapes.forEach(([label,svg],k)=>{const b=el('button','stamp');b.setAttribute('aria-label','แปะ'+label);b.innerHTML=svg;
 b.onpointerdown=e=>startDrag(e,k,-1);b.onclick=e=>{if(e.detail===0)add(k)};$('.set').append(b)});
document.addEventListener('pointermove',moveDrag);
document.addEventListener('pointerup',release);
document.addEventListener('pointercancel',cancelDrag);window.addEventListener('blur',cancelDrag);
$('#undo').onclick=()=>{if(past.length){stickers=past.pop();render()}};
$('#clear').onclick=()=>{remember();stickers=[];render()};
document.addEventListener('keydown',e=>{if(tray.hidden)return;if(e.key==='Escape'){if(active)cancelDrag();else edit(false)}if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();$('#undo').click()}});
const pages={home:$('.showcase'),work:$('.index'),about:$('.about'),contact:$('.contact')};
const titles={home:'Graphic Designer, Bangkok',work:'Selected Work',about:'About Me',contact:'Contact'};
const navLinks=$$('.links a');
$('#petal').innerHTML=shapes[0][1];
$('#postStar').setAttribute('d',burst(13,34,44));$('#postStar').setAttribute('transform','translate(45 45)');
let view='',filter='';
function route(){

 const [part,slug,id]=location.hash.slice(1).split('/'),i=data.findIndex(row=>row[1]===slug),j=i<0?-1:data[i][2].indexOf(id);
 const gallery=part==='view'&&j>=0;
 const [page,sub]=gallery?(history.state?.returnTo?.slice(1)||'work/'+slug).split('/'):[part,slug];
 const key=Object.hasOwn(pages,page)?page:'home',selection=key==='work'&&data.some(row=>row[1]===sub)?sub:'';
 if(dlg.open&&!gallery)dlg.close();
 if(!gallery)document.title='Aekdanai Uppakam (Mark) — '+(selection?data.find(row=>row[1]===selection)[0]:titles[key]);
 if(view!==key||selection!==filter){
   filter=selection;filterWork(filter);
   const initial=!view;
   view=key;
   all=key!=='home';
   edit(false);clearTrail();resetType();
   $('#board').hidden=all;$('#play').hidden=all;
   Object.entries(pages).forEach(([k,node])=>node.hidden=k!==key);
   navLinks.forEach(link=>{if(link.hash==='#'+key)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
   document.body.dataset.view=key;

   if(key==='home')theme();
   else $('meta[name=theme-color]').content=key==='contact'?'#113e30':'#f4f4ea';
   if(key==='about'&&!$('#photo').getAttribute('src'))$('#photo').src=src.portrait;
   window.scrollTo(0,0);
   if(!initial)$('#content').focus({preventScroll:true});
   if(key==='home'){fit();wave()}
   else if(key==='contact'){
     anim($('.post'),[{transform:'translateY(26px) rotate(7deg)',opacity:.4},{transform:'rotate(2deg)',opacity:1}],430);
     $$('.talk g').forEach((g,i)=>anim(g,[{transform:'translateX('+(i?5:-5)+'%)',opacity:.4},{transform:'none',opacity:1}],480,i*60));
   }else if(key==='about'){
     anim($('.collage'),[{transform:'translateY(22px) rotate(-6deg)',opacity:.2},{transform:'none',opacity:1}],420);
     $$('.mark path').forEach((g,i)=>anim(g,[{transform:'translateY(10%)'},{transform:'none'}],380,i*48))
   }else $$('.collection:not(.excluded) button').slice(0,4).forEach((t,i)=>anim(t,[{transform:'translateY(14px)',opacity:.4},{transform:'none',opacity:1}],290,i*40));
 }
 if(gallery&&(!dlg.open||brand!==i||slide!==j))open(i,j,true);
}
window.addEventListener('popstate',route);
window.addEventListener('hashchange',route);
function topPage(){window.scrollTo({top:0,behavior:moving?'smooth':'auto'});$('#content').focus({preventScroll:true})}
$('.skip').onclick=e=>{e.preventDefault();topPage()};
$('#top').onclick=topPage;
for(const a of [...navLinks,$('.brand')])a.addEventListener('click',e=>{
 if(a.hash==='#'+view&&!filter){e.preventDefault();edit(false);topPage()}
});
$('#motion').addEventListener('click',()=>{if(!moving)clearTrail()});
const localClock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hour12:false});
function clock(){const now=new Date();$('.localtime').textContent=localClock.format(now)+' ICT'}
clock();setInterval(clock,15000);
const contactLines=['BEGIN:VCARD','VERSION:3.0','FN:Aekdanai Uppakam','N:Uppakam;Aekdanai;;;','NICKNAME:Mark','TITLE:Graphic Designer','TEL;TYPE=CELL:'+$('#phone').getAttribute('href').slice(4),'EMAIL;TYPE=INTERNET:'+$('#email').textContent,'ADR;TYPE=WORK:;;;Bangkok;;;Thailand','END:VCARD',''];
$('#vcard').href='data:text/vcard;charset=utf-8,'+encodeURIComponent(contactLines.join('\r\n'));
let feedbackTimer;
$$('.copy').forEach(button=>button.onclick=async()=>{
 const isPhone=button.dataset.field==='phone',link=$('#'+button.dataset.field);
 const value=isPhone?link.textContent.replaceAll(' ',''):link.textContent;
 let success=false;
 try{await navigator.clipboard.writeText(value);success=true}catch{
   const area=el('textarea','');
   area.value=value;area.readOnly=true;area.style.cssText='position:fixed;top:0;left:0;opacity:0';
   document.body.append(area);area.select();
   try{success=document.execCommand('copy')}catch{}
   area.remove();button.focus({preventScroll:true});
 }
 if(!success){const range=document.createRange();range.selectNodeContents(link);getSelection().removeAllRanges();getSelection().addRange(range)}
 const message=$('#feedback');message.textContent=success?(isPhone?'คัดลอกเบอร์โทรแล้ว':'คัดลอกอีเมลแล้ว'):'เลือกข้อความแล้ว กดคัดลอกได้เลย';
 clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>message.textContent='',2000);
});
const dotLetters=[
 ['01111','00010','00010','00010','00010','10010','01100'],
 ['10000','10000','10000','10000','10000','10000','11111'],
 ['11111','10000','10000','11110','10000','10000','11111'],
 ['11110','10001','10001','10001','10001','10001','11110']
];
dotLetters.forEach((glyph,i)=>glyph.forEach((row,y)=>[...row].forEach((on,x)=>{
 if(on!=='1')return;
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
 dot.setAttribute('r',1.4);dot.setAttribute('cx',2+3.3*(6*i+x));dot.setAttribute('cy',5+y*3.3);
 dot.style.transitionDelay=(6*i+x)*9+'ms';$('#ledType').append(dot);
})));
const imgNotes={
 moss:'เครื่องดื่มสี่รสวางบนมอสสีเขียว',meadow:'มัทฉะลาเต้กลางทุ่งหญ้าและท้องฟ้าสีฟ้า',berry:'มัทฉะสตรอว์เบอร์รีและภาพขยายของนมกับซอสผลไม้',teaField:'เกษตรกรกำลังเก็บยอดชา',
 december:'ริบบิ้นสีเขียวขดเป็นต้นคริสต์มาส',santa:'เมนูมัทฉะหกแก้วในหมวกซานต้า',holiday:'มัทฉะสามรสบนเวทีหิมะ',merry:'กระป๋องและแก้วมัทฉะบนโต๊ะคริสต์มาส',greeting:'การ์ดอวยพรสีแดงและต้นคริสต์มาส',mat1:'มุมมองจากด้านบนของแก้วทับตัวอักษร',mat2:'โปสเตอร์มัทฉะมะม่วง',mat3:'มัทฉะในถุงหยดบนพื้นขาว',wish0:'อัลบั้มเมนูมัทฉะเจ็ดรส',
 thai2:'ต้นไม้กลางซุ้มแสงสีทองบนพื้นดำ',thai3:'แสงอาทิตย์ลอดผ่านใบไม้และกรอบภาพระยะใกล้',thai0:'ภาพผลิตภัณฑ์บนพื้นครีมพร้อมไอคอน',
 pix9:'จุดขยายป้ายทะเบียนและคนหน้าประตูในเวลากลางคืน',pix12:'ภาพเปรียบเทียบสีกลางวันกับกลางคืน',pix4:'บ้านสองชั้นและการแจ้งเตือนบนนาฬิกา',pix11:'แปลนบ้านพร้อมตำแหน่งติดตั้งกล้อง',pix10:'เส้นสัญญาณสีแดงเชื่อมอุปกรณ์ในบ้าน',pix14:'กรอบติดตามคนในภาพจากกล้องกลางคืน',pix15:'ครอบครัวในห้องนั่งเล่น',pix6:'ผู้ชายดูกล้องจากระยะไกลผ่านมือถือ',pix7:'แผนผังบ้านและตัวเลือกเพิ่มจำนวนกล้อง',pix5:'ภาพขยายป้ายทะเบียนรถกับคลื่นเสียง',pix8:'ช่างติดกล้องกับข้อความผ่อนชำระ'
};
const sections=$$('.index > *:not(.workTitle)');
let tag=-1;
sections.forEach(node=>{if(node.matches('.line'))tag++;node.dataset.group=data[tag][1]});
const filters=$$('.jump a');
function filterWork(slug){
 sections.forEach(node=>node.classList.toggle('excluded',!!slug&&node.dataset.group!==slug));
 filters.forEach(a=>a.hash==='#work'+(slug?'/'+slug:'')?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 $('.workTitle sup').textContent='('+(data.find(row=>row[1]===slug)?.[2].length??total)+')';
}
$$('[data-image]').forEach(img=>img.src=img.classList.contains('ground')?thumb.teaField:src[img.dataset.image]);
$$('[data-open]').forEach(btn=>btn.onclick=()=>{
 const k=btn.dataset.open,i=data.findIndex(row=>row[2].includes(k));open(i,data[i][2].indexOf(k));
});
const notes={pix9:$('#insight').textContent,pix11:'ถ้าเริ่มติดกล้องที่บ้าน ควรเริ่มจากตรงไหน? ผมใช้แปลนมุมสูงให้เห็นประตู โรงรถ และรั้วในภาพเดียว แล้ววางหมายเลขกำกับแต่ละจุดให้ไล่ดูตามลำดับได้',pix4:'แต่ละพื้นที่ในบ้านมีเรื่องที่ต้องคอยดูต่างกัน ผมวางตัวเลือกการแจ้งเตือนไว้ใกล้จุดที่กล้องมองเห็น แล้วเชื่อมเรื่องไปถึงข้อความที่ขึ้นบนนาฬิกา'};
$$('[data-feed]').forEach(btn=>btn.onclick=()=>{
 const k=btn.dataset.feed,screen=$('#screen'),img=screen.firstChild;
 if(k===screen.dataset.open)return;
 $$('[data-feed]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 screen.dataset.open=k;img.src=src[k];img.alt=imgNotes[k];$('#insight').textContent=notes[k];
 anim(img,[{opacity:.25,transform:'translateY(4%)'},{opacity:1,transform:'none'}],340);
});
$('#read').onclick=()=>{edit(false);$('.stories').focus({preventScroll:true});$('.stories').scrollIntoView({behavior:moving?'smooth':'instant'})};
$('#up').onclick=topPage;
window.addEventListener('scroll',()=>{if(!tray.hidden&&scrollY>90)edit(false)},{passive:true});
const share=$('#share');
share.hidden=!/^https?:$/.test(location.protocol);
share.onclick=async()=>{
 const href=location.href;
 try{await navigator.clipboard.writeText(href);share.title='คัดลอกแล้ว';$('#copyStatus').textContent='คัดลอกลิงก์แล้ว';share.classList.add('ok');setTimeout(()=>{share.classList.remove('ok');share.title='คัดลอกลิงก์ภาพนี้';$('#copyStatus').textContent=''},1600)}
 catch{window.prompt('คัดลอกลิงก์ภาพนี้',href)}
};



route();
