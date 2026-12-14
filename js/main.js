/* WhatsApp recibe el borrador sin teléfono de destino; el cliente elige el contacto dentro de la app. */
const CFG={msg:"Hola Androx, vi tu página y quiero reservar una sesión."};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add("js");
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
$$(".rv").forEach(e=>io.observe(e));requestAnimationFrame(()=>$$("#hero h1 .ln").forEach(l=>l.classList.add("in")));
const bar=$("#bar"),ps=$$("[data-p]");let tk=0;
function frame(){tk=0;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?y/h:0})`;
 if(!rm&&innerWidth>860)ps.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.transform=`translateY(${(r.top-innerHeight/2)*parseFloat(e.dataset.p)}px)`})}
addEventListener("scroll",()=>{tk||(tk=requestAnimationFrame(frame))},{passive:true});frame();
const mb=$("#mb"),nl=$("#nl");const tog=o=>{nl.classList.toggle("o2",o);mb.setAttribute("aria-expanded",o);mb.textContent=o?"Cerrar":"Menú";document.body.style.overflow=o?"hidden":""};
mb.onclick=()=>tog(!nl.classList.contains("o2"));$$("a",nl).forEach(a=>a.addEventListener("click",()=>tog(false)));
addEventListener("keydown",e=>{if(e.key==="Escape"&&nl.classList.contains("o2"))tog(false)});
const fb=$$(".fl button"),gs=$$(".g");
fb.forEach(b=>b.onclick=()=>{fb.forEach(x=>x.setAttribute("aria-pressed",x===b));gs.forEach(g=>g.hidden=!(b.dataset.f==="all"||g.dataset.c.split(" ").includes(b.dataset.f)))});
const lb=$("#lb"),li=$("img",lb),lc=$("figcaption",lb);let cur=0;
const vis=()=>gs.filter(g=>!g.hidden);
function show(i){const v=vis();cur=(i+v.length)%v.length;const g=v[cur],im=$("img",g);li.src=im.src;li.alt=im.alt;lc.textContent=`${String(cur+1).padStart(2,"0")} / ${String(v.length).padStart(2,"0")} — ${g.dataset.l}`}
gs.forEach(g=>$(".gb",g).onclick=()=>{cur=vis().indexOf(g);show(cur);lb.showModal()});
$("#lc").onclick=()=>lb.close();$("#lp").onclick=()=>show(cur-1);$("#ln").onclick=()=>show(cur+1);
lb.addEventListener("click",e=>{if(e.target===lb||e.target.tagName==="FIGURE")lb.close()});
lb.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
let sx=0;lb.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});

const ZS=[["hombro","Hombro","a",58,82,14,12,"h",3,"Curva elegante que acompaña el movimiento."],["pecho","Pecho","f",100,102,24,15,"h",4,"Lienzo amplio para composiciones simétricas."],["costillas","Costillas","f",76,152,10,22,"v",5,"Zona sensible: se trabaja con pausas."],["antebrazo","Antebrazo","a",37,162,9,22,"v",2,"Ideal para detalle, sombras y una primera pieza."],["muslo","Muslo","a",81,268,15,32,"v",1,"Lienzo amplio y cómodo para piezas grandes."],["pantorrilla","Pantorrilla","a",78,352,11,28,"v",3,"Estable para lettering y piezas verticales."],["nuca","Nuca","b",100,64,12,8,"h",3,"Formato pequeño con mucha presencia."],["espalda-alta","Espalda alta","b",100,104,30,17,"h",3,"Ancho ideal para piezas de gran formato."],["columna","Columna","b",100,142,6,36,"v",4,"Perfecta para frases y líneas largas."],["espalda-baja","Espalda baja","b",100,194,22,10,"h",3,"Diseños simétricos que acompañan la cadera."]];
const SN=["Muy baja","Baja","Media","Media-alta","Alta"],st={v:"f",z:"antebrazo",s:"Realismo",cm:12,i:""},NS="http://www.w3.org/2000/svg";
const zs=()=>ZS.filter(z=>z[2]==="a"||z[2]===st.v),Zc=()=>ZS.find(z=>z[0]===st.z);
function setLink(){const z=Zc(),t=`Zona: ${z[1]}\nTamaño: ${st.cm} cm\nEstilo: ${st.s}`+(st.i?`\nIdea: ${st.i}`:"");
 $("#tk").textContent=`Tu proyecto: ${z[1]} · ${st.cm} cm · ${st.s}`;
 $$(".cta").forEach(a=>a.href=`https://wa.me/?text=${encodeURIComponent(CFG.msg+"\n\n"+t)}`);
 $$(".via").forEach(s=>s.textContent="WhatsApp")}
function pick(id){st.z=id;paint()}
function paint(){const list=zs();if(!list.includes(Zc())){st.z=list[0][0]}const z=Zc();
 $("#body").classList.toggle("back",st.v==="b");
 $("#hz").replaceChildren(...list.map(q=>{const e=document.createElementNS(NS,"ellipse");e.setAttribute("class","hz"+(q===z?" on":""));[["cx",q[3]],["cy",q[4]],["rx",q[5]+3],["ry",q[6]+3],["role","button"],["tabindex",0],["aria-label",q[1]],["aria-pressed",q===z]].forEach(([k,v])=>e.setAttribute(k,v));e.onclick=()=>pick(q[0]);e.onkeydown=k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();pick(q[0])}};return e}));
 $("#zb").replaceChildren(...list.map(q=>{const b=document.createElement("button");b.textContent=q[1];b.setAttribute("aria-pressed",q===z);b.onclick=()=>pick(q[0]);return b}));
 $$("[data-v]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===st.v));$$("#sb button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===st.s));
 const s=st.cm*2.4,v=z[7]==="v",w=v?s*.62:s,h=v?s:s*.62,r=$("#pr"),t=$("#pt"),x=Math.max(4,Math.min(196-w,z[3]-w/2)),y=Math.max(4,Math.min(416-h,z[4]-h/2));
 r.setAttribute("width",w);r.setAttribute("height",h);r.setAttribute("x",x);r.setAttribute("y",y);t.setAttribute("x",x+w/2);t.setAttribute("y",y+h/2+3);t.textContent=st.cm+" cm";
 $("#cm").textContent=st.cm+" cm";$("#o-z").textContent=z[1];$("#o-t").textContent=st.cm+" cm";$("#o-s").textContent=SN[z[8]-1];
 $$("#sbar i").forEach((e,i)=>e.classList.toggle("f",i<z[8]));$("#tip").textContent=z[9];setLink()}
$$("[data-v]").forEach(b=>b.onclick=()=>{st.v=b.dataset.v;paint()});$$("#sb button").forEach(b=>b.onclick=()=>{st.s=b.textContent;paint()});
$("#sz").oninput=e=>{st.cm=+e.target.value;paint()};$("#ide").oninput=e=>{st.i=e.target.value.trim();setLink()};paint();
