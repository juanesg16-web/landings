/* G Clothex · Tienda en código
   Se carga con: <div id="gc-app"></div><script src=".../tienda.js"></script>
   Opciones (antes del script): window.GC_CONFIG = { api: "https://...supabase.co/functions/v1/tienda-api", modo: "vivo" }
*/
(function(){
const SRC=(document.currentScript&&document.currentScript.src)||location.href;
const BASE=SRC.replace(/[^/]*(\?.*)?$/,"");
const OPT=window.GC_CONFIG||{};
const CONFIG = {
  tienda:"gclothex",
  api: OPT.api||"https://ruqteuxcfdhpmawmrnvp.supabase.co/functions/v1/tienda-api",
  modoPrueba: OPT.modo!=="vivo" || /[?&]prueba=1/.test(location.search),
  precios:{1:129900,2:199900},
  producto:"Conjunto oversize",
  img: f=>BASE+"img/"+f+".webp",
  colores:[
    {id:"rosa", nombre:"Palo de rosa",desc:"El favorito para el día a día"},
    {id:"navy", nombre:"Azul navy",   desc:"Azul oscuro que combina con todo"},
    {id:"negro",nombre:"Negro",       desc:"Negro intenso, se ve arreglado"},
    {id:"cafe", nombre:"Café claro",  desc:"Lo más parecido a beige"},
    {id:"gris", nombre:"Gris",        desc:"Clásico y fácil de combinar"}
  ],
  tallas:["S/M","L/XL"],
  agotados:{},   // se llena desde el inventario
  quedan:{},     // unidades por color (se llena desde el inventario)
  geo:null       // departamentos y ciudades del POS
};

/* ---------- montar ---------- */
let root=document.getElementById("gc-app");
if(!root){root=document.createElement("div");root.id="gc-app";const pv=document.querySelector(".pageview");pv?pv.prepend(root):document.body.appendChild(root);}
if(document.querySelector(".pageview")){const st=document.createElement("style");st.textContent=".pageview>section,.pageview>.section,.pageview [id^='SECTION']{display:none!important}.pageview{min-height:0!important;height:auto!important}body{background:#F4F1F0}";document.head.appendChild(st);}
if(!document.querySelector('link[data-gc]')){const l=document.createElement("link");l.rel="stylesheet";l.dataset.gc=1;l.href=BASE+"tienda.css"+(SRC.includes("?")?SRC.slice(SRC.indexOf("?")):"");document.head.appendChild(l);}
if(!document.querySelector('link[data-gcf]')){const f=document.createElement("link");f.rel="stylesheet";f.dataset.gcf=1;f.href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Gelasio:wght@600;700&display=swap";document.head.appendChild(f);}
root.innerHTML=`__MARKUP__`;

const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const cop=n=>"$"+Math.round(n).toLocaleString("es-CO");
const col=id=>CONFIG.colores.find(c=>c.id===id);
const img=(f,alt,extra="")=>`<img src="${CONFIG.img(f)}" alt="${alt||""}" loading="lazy" ${extra}>`;
if(!CONFIG.modoPrueba) $("#modo").remove();
$$("[data-foto]").forEach(e=>e.innerHTML=img(e.dataset.foto,""));
if($("#vida"))$("#vida").innerHTML=CONFIG.colores.map(c=>`<figure>${img("vida-"+c.id,CONFIG.producto+" "+c.nombre)}<figcaption>${c.nombre}</figcaption></figure>`).join("");

const total=n=>Math.floor(n/2)*CONFIG.precios[2]+(n%2)*CONFIG.precios[1];
const lleno=n=>n*CONFIG.precios[1];
const agotado=(c,t)=>!!CONFIG.agotados[c+"|"+t];

/* ---------- catálogo ---------- */
let filtro="todos";
function chips(){
  const opts=[["todos","Todos"],...CONFIG.colores.map(c=>[c.id,c.nombre])];
  $("#chips").innerHTML=opts.map(([id,n])=>`<button class="${id===filtro?"on":""}" data-f="${id}">${n}</button>`).join("");
}
function grid(){
  $("#grid").innerHTML=CONFIG.colores.filter(c=>filtro==="todos"||c.id===filtro).map(c=>{
    const ag=CONFIG.tallas.every(t=>agotado(c.id,t)), q=CONFIG.quedan[c.id];
    const badge=ag?"Agotado":(q!=null&&q<=5?"¡Últimas "+q+"!":"");
    return `<div class="card"><div class="ph" style="position:relative;aspect-ratio:4/5">${img("card-"+c.id,CONFIG.producto+" "+c.nombre)}${badge?`<span class="badge">${badge}</span>`:""}</div><div class="bd"><h3>${CONFIG.producto} · ${c.nombre}</h3><p>${c.desc}</p><span class="pill">${cop(CONFIG.precios[1])}</span><div class="mini">o 2 por ${cop(CONFIG.precios[2])}</div><button class="btn-dark" data-ver="${c.id}" ${ag?"disabled":""}>${ag?"Agotado":"Ver y pedir"}</button></div></div>`;
  }).join("");
}
root.addEventListener("click",e=>{
  const f=e.target.closest("[data-f]");if(f){filtro=f.dataset.f;chips();grid();}
  const v=e.target.closest("[data-ver]");if(v)abrirFicha(v.dataset.ver);
  if(e.target.closest("[data-abrir-pedido]"))abrirPedido();
  if(e.target.closest("[data-cerrar]")||e.target.id==="velo")cerrar();
  const a=e.target.closest('a[href^="#"]');if(a){const t=$(a.getAttribute("href"));if(t){e.preventDefault();cerrar();setTimeout(()=>t.scrollIntoView({behavior:"smooth"}),50);}}
});

/* ---------- hojas ---------- */
function abrir(id){$$(".hoja").forEach(h=>h.classList.remove("on"));$("#"+id).classList.add("on");$("#velo").classList.add("on");document.documentElement.style.overflow="hidden";$("#"+id).scrollTop=0;}
function cerrar(){$$(".hoja").forEach(h=>h.classList.remove("on"));$("#velo").classList.remove("on");document.documentElement.style.overflow="";}

/* ---------- ficha ---------- */
const F={color:null,talla:null,cant:1};
function abrirFicha(id){
  const c=col(id);F.color=id;F.cant=1;F.talla=CONFIG.tallas.find(t=>!agotado(id,t));
  $("#f-gal").innerHTML=img("vida-"+id,c.nombre)+img("card-"+id,c.nombre);
  $("#f-dots").innerHTML="<i class=on></i><i></i>";
  $("#f-gal").onscroll=()=>{const k=Math.round($("#f-gal").scrollLeft/$("#f-gal").clientWidth);$$("#f-dots i").forEach((d,j)=>d.classList.toggle("on",j===k));};
  const q=CONFIG.quedan[id];
  $("#f-kick").textContent="Envío gratis · Pagas al recibir"+(q!=null&&q<=10?` · Quedan ${q}`:"");
  $("#f-nombre").textContent=`${CONFIG.producto} · ${c.nombre}`;
  $("#f2-color").innerHTML=CONFIG.colores.map(x=>`<option value="${x.id}" ${x.id===id?"selected":""}>${x.nombre}</option>`).join("");
  pintarFicha();abrir("ficha");track("ViewContent",{content_name:`${CONFIG.producto} ${c.nombre}`,value:CONFIG.precios[1],currency:"COP"});
}
function pintarFicha(){
  $("#f-tallas").innerHTML=CONFIG.tallas.map(t=>{const ag=agotado(F.color,t);return `<button data-t="${t}" class="${t===F.talla?"on":""}" ${ag?"disabled":""}>${t}${ag?" · agotada":""}</button>`}).join("");
  $$("#ficha .opc").forEach(o=>o.classList.toggle("on",+o.dataset.cant===F.cant));
  $("#f-segundo").style.display=F.cant===2?"block":"none";
  $("#f-comprar").textContent=`Pedir ahora · ${cop(CONFIG.precios[F.cant])}`;
}
$("#f-tallas").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b){F.talla=b.dataset.t;pintarFicha();}});
$$("#ficha .opc").forEach(o=>o.addEventListener("click",()=>{F.cant=+o.dataset.cant;pintarFicha();}));
function lineasFicha(){const l=[{color:F.color,talla:F.talla}];if(F.cant===2)l.push({color:$("#f2-color").value,talla:$("#f2-talla").value});return l;}
$("#f-comprar").onclick=()=>{if(!F.talla)return;lineasFicha().forEach(agregar);abrirPedido();};
$("#f-agregar").onclick=()=>{if(!F.talla)return;lineasFicha().forEach(agregar);cerrar();toast("Agregado a tu pedido");};

/* ---------- carrito ---------- */
let carrito=[];
try{carrito=JSON.parse(localStorage.getItem("gc_pedido")||"[]")}catch(e){}
function guardar(){try{localStorage.setItem("gc_pedido",JSON.stringify(carrito))}catch(e){};barra();}
function agregar({color,talla}){const it=carrito.find(i=>i.color===color&&i.talla===talla);it?it.cant++:carrito.push({color,talla,cant:1});guardar();track("AddToCart",{value:CONFIG.precios[1],currency:"COP"});}
const unidades=()=>carrito.reduce((a,i)=>a+i.cant,0);
function barra(){const n=unidades();$("#n-pedido").textContent=n;$("#bar").classList.toggle("on",n>0);$("#bar-tot").textContent=cop(total(n));}

function abrirPedido(){pintarPedido();abrir("pedido");if(unidades())track("InitiateCheckout",{value:total(unidades()),currency:"COP"});}
function pintarPedido(){
  const n=unidades(),b=$("#p-cuerpo");
  if(!n){b.innerHTML=`<div class="ph-t">Tu pedido</div><div class="vacio">Todavía no has elegido nada.<br><br><button class="btn-dark" style="width:auto;padding:12px 20px" data-cerrar>Ver colores</button></div>`;return;}
  const falta=n%2===1;
  const msg=falta?`Agrega 1 conjunto más y ahorras ${cop(CONFIG.precios[1]*2-CONFIG.precios[2])}`:`¡Tienes el precio de 2! Ahorras ${cop(lleno(n)-total(n))}`;
  b.innerHTML=`<div class="ph-t">Tu pedido</div>
  <div class="prog">${msg}<div class="track"><i style="width:${falta?50:100}%"></i></div></div>
  ${carrito.map((i,k)=>{const c=col(i.color);return `<div class="item"><div class="ph">${img("card-"+i.color,c.nombre)}</div><div class="t">${CONFIG.producto}<small>${c.nombre} · Talla ${i.talla}</small></div><div class="qty"><button data-menos="${k}">−</button>${i.cant}<button data-mas="${k}">+</button></div></div>`}).join("")}
  <div class="res"><div><span>${n} conjunto${n>1?"s":""}</span><span>${n>1?`<s style="color:var(--gris);margin-right:6px">${cop(lleno(n))}</s>`:""}${cop(total(n))}</span></div><div><span>Envío</span><span class="ok">GRATIS</span></div><div class="tot"><span>Total a pagar al recibir</span><span>${cop(total(n))}</span></div></div>
  <form id="frm" novalidate>
    <div class="lbl" style="margin-top:20px;font-size:15px">Datos de envío</div>
    <div class="f"><label>Nombre y apellido</label><input name="nombre" autocomplete="name" placeholder="Ej: Laura Gómez"><div class="err">Escribe tu nombre completo</div></div>
    <div class="f"><label>Celular (WhatsApp)</label><input name="telefono" inputmode="tel" autocomplete="tel" placeholder="3xx xxx xxxx"><div class="err">Escribe un celular de 10 dígitos</div></div>
    <div class="f"><label>Departamento</label><select name="departamento"><option value="">Cargando…</option></select><div class="err">Elige el departamento</div></div>
    <div class="f"><label>Ciudad o municipio</label><select name="ciudad" disabled><option value="">Primero elige el departamento</option></select><div class="err">Elige la ciudad</div></div>
    <div class="f"><label>Dirección completa</label><input name="direccion" autocomplete="street-address" placeholder="Calle, número, barrio, apto"><div class="err">Escribe la dirección con barrio</div></div>
    <div class="f"><label>Indicaciones (opcional)</label><input name="notas" placeholder="Ej: casa esquinera, portería"></div>
    <div class="aviso">📦 La transportadora te avisa el día de entrega. Ten el pago listo o deja a alguien de confianza que lo reciba.</div>
    <button class="btn-rosa" type="submit" style="margin-top:16px">Confirmar pedido · ${cop(total(n))}</button>
    <div class="nota">Pagas en efectivo cuando te llegue. Te confirmamos por WhatsApp.</div>
  </form>`;
  cargarGeo();
  $("#frm").addEventListener("submit",enviar);
}
$("#pedido").addEventListener("click",e=>{
  const m=e.target.closest("[data-menos]"),p=e.target.closest("[data-mas]");
  if(m){const i=carrito[+m.dataset.menos];i.cant--;if(!i.cant)carrito.splice(+m.dataset.menos,1);guardar();pintarPedido();}
  if(p){carrito[+p.dataset.mas].cant++;guardar();pintarPedido();}
});

/* ---------- departamentos y ciudades (del POS) ---------- */
const DEMO=[{id:"",nombre:"Antioquia"},{id:"",nombre:"Bogotá D.C."},{id:"",nombre:"Valle del Cauca"}];
let depsP=null;const ciudadesP={};
const api=(q)=>fetch(CONFIG.api+"?tienda="+CONFIG.tienda+"&"+q).then(r=>{if(!r.ok)throw 0;return r.json()});
const traerDeps=()=>depsP||(depsP=api("accion=geo").then(j=>j.departamentos).catch(()=>{depsP=null;return DEMO}));
const traerCiudades=id=>ciudadesP[id]||(ciudadesP[id]=api("accion=ciudades&dep="+encodeURIComponent(id)).then(j=>j.ciudades).catch(()=>{delete ciudadesP[id];return []}));
async function cargarGeo(){
  const dep=$("#frm [name=departamento]"),ciu=$("#frm [name=ciudad]");
  const deps=await traerDeps(); if(!dep.isConnected)return;
  dep.innerHTML=`<option value="">Elige tu departamento</option>`+deps.map((d,k)=>`<option value="${k}">${d.nombre}</option>`).join("");
  dep._deps=deps;
  dep.onchange=async()=>{const d=deps[dep.value];ciu.disabled=true;ciu.innerHTML=`<option value="">${d?"Cargando ciudades…":"Primero elige el departamento"}</option>`;if(!d)return;
    const cs=d.id?await traerCiudades(d.id):[{id:"",nombre:"(demo) Ciudad principal"}];ciu._cs=cs;
    ciu.innerHTML=`<option value="">Elige tu ciudad</option>`+cs.map((c,k)=>`<option value="${k}">${c.nombre}</option>`).join("");ciu.disabled=false;};
}

/* ---------- enviar ---------- */
async function enviar(e){
  e.preventDefault();
  const fd=Object.fromEntries(new FormData(e.target));
  const reglas={nombre:v=>v.trim().split(/\s+/).length>=2,telefono:v=>/^3\d{9}$/.test(v.replace(/\D/g,"").replace(/^57(?=3\d{9}$)/,"")),departamento:v=>v!=="",ciudad:v=>v!=="",direccion:v=>v.trim().length>=8};
  let ok=true;Object.entries(reglas).forEach(([k,fn])=>{const bad=!fn(fd[k]||"");e.target.querySelector(`[name=${k}]`).closest(".f").classList.toggle("mal",bad);if(bad)ok=false;});
  if(!ok){e.target.querySelector(".mal input,.mal select")?.focus();return;}
  const d=(e.target.querySelector("[name=departamento]")._deps||[])[fd.departamento]||{}, c=(e.target.querySelector("[name=ciudad]")._cs||[])[fd.ciudad]||{};
  const n=unidades();
  const pedido={tienda:CONFIG.tienda,nombre:fd.nombre.trim(),telefono:fd.telefono.replace(/\D/g,"").replace(/^57(?=3\d{9}$)/,""),
    departamento:d.nombre,departamento_id:d.id,ciudad:c.nombre,ciudad_id:c.id,direccion:fd.direccion.trim(),notas:fd.notas||"",
    items:carrito.map(i=>({color:col(i.color).nombre,talla:i.talla,cantidad:i.cant})),unidades:n,total:total(n),
    utm:Object.fromEntries(new URLSearchParams(location.search)),pagina:location.href.split("?")[0],webcake:OPT.pagina||(location.pathname.match(/[0-9a-f]{8}-[0-9a-f-]{27}/i)||[])[0]||null,prueba:CONFIG.modoPrueba};
  const btn=e.target.querySelector("button[type=submit]");btn.disabled=true;btn.textContent="Enviando…";
  try{
    let pos=null,pid=null;
    if(!CONFIG.modoPrueba&&CONFIG.api){const r=await fetch(CONFIG.api+"?accion=pedido",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(pedido)});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||"error");pos=j.pedido;pid=j.id;}
    else console.log("PEDIDO (modo prueba):",pedido);
    track("Purchase",{value:pedido.total,currency:"COP",num_items:n});
    carrito=[];guardar();
    $("#p-cuerpo").innerHTML=`<div class="gracias"><div class="chk">✓</div><h3>¡Pedido recibido!</h3><p>Gracias, ${pedido.nombre.split(" ")[0]}. Te escribimos por WhatsApp para confirmar${pos?` tu pedido #${pos}`:""}.<br>Llega en aproximadamente 3 a 5 días hábiles y pagas <b id="g-total">${cop(pedido.total)}</b> al recibir.</p>${CONFIG.modoPrueba?'<p style="color:#6B5500;font-size:12px">(Vista previa: este pedido no se envió)</p>':""}${OPT.upsell===false?"":upsellHTML()}<button class="btn-dark" style="margin-top:20px" data-cerrar>Listo</button></div>`;
    if(OPT.upsell!==false)activarUpsell({id:pid,telefono:pedido.telefono,total:pedido.total});
  }catch(err){btn.disabled=false;btn.textContent=`Confirmar pedido · ${cop(total(n))}`;toast("No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.");}
}

/* ---------- utilidades ---------- */
function track(ev,data){try{window.fbq&&fbq("track",ev,data)}catch(e){}}
function toast(t){const d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#17171C;color:#fff;padding:11px 16px;border-radius:12px;font-size:13.5px;font-weight:600;z-index:2147483000;box-shadow:0 8px 20px rgba(0,0,0,.25);font-family:Archivo,sans-serif";document.body.appendChild(d);setTimeout(()=>d.remove(),2200);}

/* ---------- inventario ---------- */
async function cargarStock(){
  if(!CONFIG.api)return;
  try{const j=await fetch(CONFIG.api+"?accion=stock&tienda="+CONFIG.tienda).then(r=>r.json());
    if(j.agotados)CONFIG.agotados=j.agotados; if(j.quedan)CONFIG.quedan=j.quedan; grid();}catch(e){}
}

chips();grid();barra();cargarStock();

/* ---------- v3 · estilo Nix: hero de color, ventana, etiquetas, números, lookbook ---------- */
(function(){
const red=matchMedia("(prefers-reduced-motion: reduce)").matches;
const TONO={rosa:["#EBD3D2","#3A1E22","#D69CA3"],navy:["#1E2A44","#F4E8E6","#24314F"],negro:["#1A1A1C","#F4E8E6","#1B1B1D"],cafe:["#D8C6B0","#2E2418","#BFA383"],gris:["#C9CACD","#1C1D20","#A4A6AA"]};
const C=CONFIG.colores;
const hero=$("#cx-hero"),st=$("#cx-st"),sw=$("#cx-sw"),cv=$(".cx-cv"),ctx=cv.getContext("2d"),tt=$(".cx-t"),cnt=$(".cx-n"),fix=$("#cx-fix"),fixc=$("#cx-fixc");
st.innerHTML=C.map((c,k)=>`<img class="cx-ph${k?"":" on"}" src="${CONFIG.img("card-"+c.id)}" alt="${CONFIG.producto} ${c.nombre}" ${k?"":'fetchpriority="high"'}>`).join("");
sw.innerHTML=C.map((c,k)=>`<button type="button" class="cx-b${k?"":" on"}" aria-label="${c.nombre}" aria-pressed="${k?"false":"true"}"><i style="background:${TONO[c.id][2]}"></i><span>${c.nombre}</span></button>`).join("");
const phs=[...st.children],bs=[...sw.children];
let cur=0,busy=false,queued=null;const dpr=Math.min(2,window.devicePixelRatio||1);
const hexA=(h,a)=>{h=h.slice(1);return `rgba(${parseInt(h.slice(0,2),16)},${parseInt(h.slice(2,4),16)},${parseInt(h.slice(4,6),16)},${a})`};
function size(){const r=cv.getBoundingClientRect();cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);}
size();addEventListener("resize",size);
function letters(s,step){tt.innerHTML="";[...s].forEach((ch,i)=>{const sp=document.createElement("span");sp.className="cx-l";sp.style.transitionDelay=i*step+"ms";sp.textContent=ch===" "?" ":ch;tt.appendChild(sp);});}
function up(){tt.style.fontSize="";const w=tt.clientWidth,s=tt.scrollWidth;if(s>w)tt.style.fontSize=Math.floor(66*w/s)+"px";void tt.offsetWidth;tt.classList.add("cx-up");}
function paint(i){const t=TONO[C[i].id];hero.style.setProperty("--band",t[0]);hero.style.setProperty("--ink",t[1]);}
const pad=n=>(n<10?"0":"")+n;
const ease=x=>x<.22?.12*Math.pow(x/.22,2):.12+.88*(x-.22)/.78;
letters(C[0].nombre.toUpperCase(),60);setTimeout(up,250);
phs.forEach((p,k)=>{if(k){const im=new Image();im.src=p.src;}});
function marcarAgotados(){bs.forEach((b,k)=>b.classList.toggle("ag",CONFIG.tallas.every(t=>agotado(C[k].id,t))));}
function go(i,from){
  if(i===cur)return;if(busy){queued=i;return;}busy=true;
  const prev=cur;cur=i;fixc.textContent=C[i].nombre;
  bs.forEach((b,k)=>{b.classList.toggle("on",k===i);b.setAttribute("aria-pressed",k===i);});
  cnt.textContent=pad(i+1)+" / "+pad(C.length);
  tt.classList.remove("cx-up");tt.classList.add("cx-out");
  setTimeout(()=>{tt.classList.remove("cx-out");letters(C[i].nombre.toUpperCase(),35);up();},280);
  const nx=phs[i];
  if(red){phs[prev].classList.remove("on");nx.classList.add("on");paint(i);busy=false;return;}
  const r=cv.getBoundingClientRect(),br=(from||bs[i]).getBoundingClientRect();
  const x0=br.right-23-r.left,y0=br.top+br.height/2-r.top;
  const R=Math.hypot(Math.max(x0,r.width-x0),Math.max(y0,r.height-y0))+30;
  phs.forEach(p=>p.style.zIndex=1);phs[prev].style.zIndex=2;
  nx.style.clipPath=`circle(0px at ${x0}px ${y0}px)`;nx.style.zIndex=3;nx.classList.add("on");
  const parts=Array.from({length:110},()=>({a:Math.random()*Math.PI*2,o:(Math.random()-.5)*34,s:.5+Math.random()*2.4,w:Math.random()<.55,l:Math.random()}));
  const t0=performance.now(),D=780,col=TONO[C[i].id][0];let painted=false;
  (function frame(now){
    const x=Math.min(1,(now-t0)/D),rad=ease(x)*R;
    nx.style.clipPath=`circle(${rad.toFixed(1)}px at ${x0.toFixed(0)}px ${y0.toFixed(0)}px)`;
    if(!painted&&x>.42){painted=true;paint(i);}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,r.width,r.height);
    ctx.beginPath();ctx.arc(x0,y0,Math.max(0,rad),0,Math.PI*2);ctx.lineWidth=12*(1-x*.6);ctx.strokeStyle=hexA(col,.85*(1-x*.7));ctx.stroke();
    for(const p of parts){const rr=Math.max(0,rad+p.o+x*22*p.l);ctx.beginPath();ctx.arc(x0+Math.cos(p.a)*rr,y0+Math.sin(p.a)*rr,p.s,0,Math.PI*2);ctx.fillStyle=p.w?`rgba(255,255,255,${(.9*(1-x)).toFixed(3)})`:hexA(col,(.95*(1-x)).toFixed(3));ctx.fill();}
    if(x<1){requestAnimationFrame(frame);return;}
    ctx.clearRect(0,0,r.width,r.height);nx.style.clipPath="none";phs[prev].classList.remove("on");paint(i);busy=false;
    if(queued!==null){const n=queued;queued=null;go(n,bs[n]);}
  })(t0);
}
bs.forEach((b,k)=>{b.addEventListener("click",()=>go(k,b));
  b.addEventListener("keydown",e=>{let n=null;if(e.key==="ArrowDown"||e.key==="ArrowRight")n=(k+1)%bs.length;if(e.key==="ArrowUp"||e.key==="ArrowLeft")n=(k-1+bs.length)%bs.length;if(n!==null){e.preventDefault();bs[n].focus();go(n,bs[n]);}});});
/* "Pedir en este color" abre la ficha (el popup de la tienda) con ese color */
root.addEventListener("click",e=>{if(e.target.closest("[data-pedir-color]"))abrirFicha(C[cur].id);});

/* apariciones: el contenido ya se ve sin ellas; solo se arman si están más abajo de la pantalla */
const onView=(el,cb,th=.3)=>{if(!el)return;if(!("IntersectionObserver" in window)){cb();return;}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.disconnect();cb();}}),{threshold:th});io.observe(el);};
const abajo=el=>el&&el.getBoundingClientRect().top>innerHeight*.9;
$$(".cx-rv-in").forEach(el=>{if(red||!abajo(el)){el.classList.add("in");return;}onView(el,()=>el.classList.add("in"),.2);});
const pin=$("#cxp");if(!red&&abajo(pin)){pin.classList.add("arm");onView(pin,()=>pin.classList.remove("arm"));}
const note=$("#cx-note");
if(note&&!red&&abajo(note)){note.innerHTML=note.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(" ");note.classList.add("arm");onView(note,()=>$$("#cx-note .w").forEach((s,i)=>setTimeout(()=>s.classList.add("on"),i*90)),.6);}
const nn=$("#cxn");
if(nn&&!red&&abajo(nn)){nn.classList.add("arm");onView(nn,()=>{nn.classList.remove("arm");$$("#cxn [data-to]").forEach(el=>{const to=+el.dataset.to,t0=performance.now();(function f(now){const x=Math.min(1,(now-t0)/1700);el.textContent=Math.round(to*(1-Math.pow(1-x,5)));if(x<1)requestAnimationFrame(f);})(t0);});});}

/* scroll: ventana que crece, columnas del lookbook y barra fija de compra */
const win=$("#cx-win"),wf=$(".cx-wf"),w1=$(".cx-win .w1"),w2=$(".cx-win .w2"),cols=$$(".cx-col"),lb=$("#cx-lb"),btn=$(".cx-buy .cx-btn");
let tick=false;
function onScroll(){tick=false;const vh=innerHeight;
  if(win&&!red){const r=win.getBoundingClientRect();const t=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height*.35)));const e=t*t*(3-2*t);wf.style.transform=`scale(${(1+e*1.85).toFixed(3)})`;wf.style.borderRadius=(18-e*10).toFixed(1)+"px";const o=Math.max(0,1-Math.max(0,e-.55)*2.6);w1.style.opacity=o;w2.style.opacity=o;}
  if(lb&&!red){const r=lb.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=(vh-r.top)/(vh+r.height);cols.forEach((c,i)=>c.style.transform=`translate3d(0,${(p*[-90,70,-130][i]).toFixed(1)}px,0)`);}}
  const abierta=!!root.querySelector(".hoja.on");
  fix.classList.toggle("show",btn.getBoundingClientRect().bottom<0&&!unidades()&&!abierta);
}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll);}},{passive:true});
setInterval(()=>{onScroll();marcarAgotados();},700);onScroll();
})();

/* ---------- Upsell: Kit Satín al 50% en el mismo pedido ---------- */
const KIT={precio:109900,oferta:54900,img:"https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129792/1776260218Kit%20de%20accesorios%20de%20sat%C3%A9n%20para%20cabello.png",
  colores:[{k:"Rosa",hex:"#E8B4BC"},{k:"Negro",hex:"#1E1E1E"},{k:"Blanco",hex:"#F4F1EC"}]};
function upsellHTML(){
  return `<div class="ups" id="ups"><div class="ups-tag">¡Espera! Oferta solo para ti</div>
  <div class="ups-row"><img src="${KIT.img}" alt="Kit Satín" loading="lazy"><div><b>Kit Satín para el cabello</b><p>12 piezas de satín que cuidan tu cabello del frizz y el quiebre.</p>
  <div class="ups-p"><s>${cop(KIT.precio)}</s> <span>${cop(KIT.oferta)}</span> <em>-50%</em></div></div></div>
  <div class="ups-c">${KIT.colores.map((c,i)=>`<button type="button" data-kc="${c.k}" class="${i===0?"on":""}"><i style="background:${c.hex}"></i>${c.k}</button>`).join("")}</div>
  <button type="button" class="btn-rosa" id="ups-si">Sí, agrégalo a mi pedido · ${cop(KIT.oferta)}</button>
  <button type="button" class="ups-no" id="ups-no">No, gracias</button>
  <small>Va en el mismo paquete, sin costo de envío. Pagas todo al recibir.</small></div>`;
}
function activarUpsell(ped){
  const box=$("#ups");if(!box)return;let color=KIT.colores[0].k;
  box.querySelectorAll("[data-kc]").forEach(b=>b.onclick=()=>{color=b.dataset.kc;box.querySelectorAll("[data-kc]").forEach(x=>x.classList.toggle("on",x===b));});
  $("#ups-no").onclick=()=>{box.remove();};
  $("#ups-si").onclick=async()=>{
    const btn=$("#ups-si");btn.disabled=true;btn.textContent="Agregando…";
    try{
      let total=ped.total+KIT.oferta;
      if(!CONFIG.modoPrueba&&CONFIG.api&&ped.id){const r=await fetch(CONFIG.api+"?accion=upsell",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tienda:CONFIG.tienda,id:ped.id,telefono:ped.telefono,color})});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||"error");total=j.total||total;}
      track("Purchase",{value:KIT.oferta,currency:"COP",content_name:"Kit Satín upsell"});
      $("#g-total").textContent=cop(total);
      box.innerHTML=`<div class="ups-ok">✓ Kit Satín ${color} agregado a tu pedido.<br>Total a pagar al recibir: <b>${cop(total)}</b></div>`;
    }catch(err){btn.disabled=false;btn.textContent=`Sí, agrégalo a mi pedido · ${cop(KIT.oferta)}`;toast(String(err.message||"").includes("venció")?"La oferta ya venció":"No se pudo agregar. Escríbenos por WhatsApp y te lo sumamos.");}
  };
}
})();
