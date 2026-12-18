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
    {id:"vino", nombre:"Vino tinto",  desc:"Nuevo color, elegante y cálido", nuevo:true},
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
if(!document.querySelector('link[data-gcf]')){const f=document.createElement("link");f.rel="stylesheet";f.dataset.gcf=1;f.href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Gelasio:wght@600;700&display=swap";document.head.appendChild(f);}
root.innerHTML=`

<div class="modo" id="modo">Vista previa · los pedidos de esta página no se envían al POS</div>

<div class="anuncio"><div class="mq"><span>🚚 Envío gratis a toda Colombia</span><span>💵 Pagas en efectivo al recibir</span><span>🔥 Lleva 2 por $199.900</span><span>🚚 Envío gratis a toda Colombia</span><span>💵 Pagas en efectivo al recibir</span><span>🔥 Lleva 2 por $199.900</span></div></div>

<header class="hdr">
  <div class="logo">G <b>CLOTHEX</b></div>
  <button class="btn-pedido" data-abrir-pedido>
    <svg class="ic" style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
    Mi pedido <span class="n" id="n-pedido">0</span>
  </button>
</header>

<section class="hero">
  <div class="ph" data-foto="hero"><span>FOTO PRINCIPAL<br>modelo con el conjunto</span></div>
  <div class="precio-tag"><small>Lleva 2 por</small><b>$199.900</b><small class="pt-cu">$99.950 cada uno</small></div>
  <div class="tx">
    <h1 class="serif">Cómoda, pero sin verte en pijama</h1>
    <p>Conjunto oversize: buzo + pantalón ancho del mismo color. 6 colores.</p>
    <a class="cta" href="#colores">Ver colores</a>
  </div>
</section>

<div class="trust">
  <div><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#17171C" stroke-width="1.8"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg><span><b>Envío gratis</b>a toda Colombia</span></div>
  <div><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#17171C" stroke-width="1.8"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg><span><b>Pagas al recibir</b>en efectivo</span></div>
  <div><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#17171C" stroke-width="1.8"><path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/></svg><span><b>Llega en 1 a 6 días</b>según tu ciudad</span></div>
  <div><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#17171C" stroke-width="1.8"><path d="M4 18l1.5-4A8 8 0 1 1 9 18.5L4 18Z"/></svg><span><b>Te confirmamos</b>por WhatsApp</span></div>
</div>

<section class="sec pasos">
  <h2>Pedir es muy fácil</h2>
  <ol>
    <li><i>1</i><div><b>Elige color y talla</b><p>Puedes mezclar colores en un mismo pedido.</p></div></li>
    <li><i>2</i><div><b>Déjanos tus datos de envío</b><p>Nombre, celular y dirección. Nada de tarjetas.</p></div></li>
    <li><i>3</i><div><b>Pagas cuando te llegue</b><p>Te confirmamos por WhatsApp y lo recibes en casa.</p></div></li>
  </ol>
</section>

<section class="sec" id="colores">
  <h2>Elige tu color</h2>
  <p class="sub">Toca un color para ver tallas y pedir. Puedes mezclar colores en tu pedido.</p>
  <div class="chips" id="chips"></div>
  <div class="grid" id="grid"></div>
</section>

<section class="sec oferta">
  <h2>Elige tu oferta</h2>
  <p class="sub">Los dos con envío gratis y pago contra entrega.</p>
  <div class="ofs">
    <div class="of"><b>1 conjunto</b><div class="op">$129.900</div><p>Buzo + pantalón del mismo color.</p><a class="btn-line" href="#colores">Elegir color</a></div>
    <div class="of top"><span class="tag">MÁS ELEGIDA</span><b>Lleva 2</b><div class="op">$199.900 <s>$259.800</s></div><p>Sale a $99.950 cada uno. Ahorras $59.900 y puedes elegir colores distintos.</p><a class="btn-rosa" href="#colores">Quiero 2</a></div>
  </div>
</section>

<section class="sec" style="padding-right:0">
  <h2>Así se ve puesto</h2>
  <p class="sub" style="padding-right:16px">Para la casa, el café o el viaje. Sin cambiarte.</p>
  <div class="vida" id="vida"></div>
</section>

<section class="sec">
  <h2>Por qué te va a encantar</h2>
  <div class="bens">
    <div><span>☁️</span><b>Suave</b><p>Agradable desde que te lo pones.</p></div>
    <div><span>🤸‍♀️</span><b>Flexible</b><p>Elasticidad ligera para moverte libre.</p></div>
    <div><span>👚</span><b>Holgado</b><p>Corte oversize que no aprieta.</p></div>
    <div><span>✨</span><b>Se ve arreglado</b><p>Para salir sin cambiarte.</p></div>
    <div><span>🌤️</span><b>Frío o templado</b><p>Abriga sin ser perchado.</p></div>
    <div><span>🧺</span><b>Fácil de lavar</b><p>No se encoge ni transparenta.</p></div>
  </div>
  <div class="ad">
    <div class="a"><b>Sin el conjunto</b><ul><li>Ropa que aprieta</li><li>Pensar qué ponerte</li><li>Cambiarte para salir</li><li>Sentirte en pijama</li></ul></div>
    <div class="d"><b>Con el conjunto</b><ul><li>Comodidad todo el día</li><li>Te vistes en 1 minuto</li><li>De la casa a la calle</li><li>Te ves arreglada</li></ul></div>
  </div>
</section>

<section class="sec" style="background:#FCFAF9">
  <h2>Así es tu conjunto</h2>
  <p class="sub">Los detalles que lo hacen ver arreglado.</p>
  <div class="feats">
    <div class="feat"><div class="ph" data-foto="cuello"><span>FOTO cuello</span></div><div><b>Cuello con efecto capa</b><p>Ribete blanco interno que se asoma, como si llevaras una camiseta debajo.</p></div></div>
    <div class="feat"><div class="ph" data-foto="punos"><span>FOTO puños</span></div><div><b>Puños con franja</b><p>La franja blanca asoma en los puños, como una camiseta debajo.</p></div></div>
    <div class="feat"><div class="ph" data-foto="ruedo"><span>FOTO ruedo</span></div><div><b>Ruedo en capas</b><p>La franja blanca también asoma en el ruedo del buzo.</p></div></div>
    <div class="feat"><div class="ph" data-foto="aberturas"><span>FOTO aberturas</span></div><div><b>Aberturas laterales</b><p>Cortes cortos a los lados del ruedo para que caiga mejor.</p></div></div>
    <div class="feat"><div class="ph" data-foto="cintura"><span>FOTO cintura</span></div><div><b>Pantalón ancho con cordón</b><p>Cintura elástica con cordón ajustable y pierna amplia.</p></div></div>
  </div>
  <div class="tela"><b>Tela:</b> 70% algodón, 20% poliéster y 10% spandex. Suave, con elasticidad ligera, no transparenta y no es perchada: sirve para clima frío y templado.</div>
</section>

<section class="sec social">
  <h2>Ya lo están usando</h2>
  <div class="nums">
    <div><b>+100</b><span>conjuntos entregados</span></div>
    <div><b>38</b><span>ciudades</span></div>
    <div><b>18</b><span>departamentos</span></div>
  </div>
  <blockquote>“Bastante cómodo, abriga rico, estoy feliz con la compra.”<cite>Gloria I. · comentario en Facebook</cite></blockquote>
</section>

<section class="sec" id="tallas">
  <h2>Guía de tallas</h2>
  <p class="sub">Medidas en centímetros, sin estirar. El corte es holgado a propósito.</p>
  <table class="tbl">
    <tr><th>Buzo</th><th>S/M</th><th>L/XL</th></tr>
    <tr><td>Busto (contorno)</td><td>112</td><td>120</td></tr>
    <tr><td>Hombro</td><td>44</td><td>46</td></tr>
    <tr><td>Manga</td><td>60</td><td>62</td></tr>
    <tr><td>Largo</td><td>58</td><td>60</td></tr>
  </table>
  <table class="tbl">
    <tr><th>Pantalón</th><th>S/M</th><th>L/XL</th></tr>
    <tr><td>Cintura (contorno)</td><td>82</td><td>100</td></tr>
    <tr><td>Cadera (contorno)</td><td>96</td><td>102</td></tr>
    <tr><td>Largo</td><td>98</td><td>100</td></tr>
    <tr><td>Tiro</td><td>30</td><td>33</td></tr>
  </table>
  <p class="tip">S/M va entre S y M; L/XL entre L y XL. Buzo y pantalón vienen en la misma talla. ¿Dudas? Escríbenos y te ayudamos a elegir.</p>
</section>

<section class="sec segura">
  <h2>Compras sin riesgo</h2>
  <div class="gar">
    <div><span>💵</span><b>No pagas nada por adelantado</b><p>Pagas en efectivo cuando el pedido llega a tus manos.</p></div>
    <div><span>💬</span><b>Te confirmamos por WhatsApp</b><p>Revisamos tus datos antes de enviarlo.</p></div>
    <div><span>🔁</span><b>Cambio de talla o color</b><p>Si nos equivocamos nosotros, el envío del cambio va por nuestra cuenta.</p></div>
    <div><span>📦</span><b>Envío con guía</b><p>Despachamos desde Medellín con transportadora.</p></div>
  </div>
</section>

<section class="sec">
  <h2>Preguntas frecuentes</h2>
  <details><summary>¿Cómo pago?</summary><p>En efectivo cuando te llegue el pedido. No pagas nada por adelantado.</p></details>
  <details><summary>¿Cuánto se demora?</summary><p>Aproximadamente 1 a 2 días en Medellín y su área metropolitana, 1 a 3 días en ciudades principales y 3 a 6 días en otros municipios. Fines de semana y festivos las transportadoras no entregan.</p></details>
  <details><summary>¿Tengo que estar para recibir?</summary><p>Sí. La transportadora te avisa el día de entrega. Si no vas a estar, deja a alguien de confianza con el pago listo, o pídenos enviarlo a una oficina de la transportadora para recogerlo.</p></details>
  <details><summary>¿Puedo cambiar la talla o el color?</summary><p>Sí, con la prenda sin uso. Si nos equivocamos de talla o color, el envío del cambio lo asumimos nosotros; si lo quieres cambiar por gusto, el envío lo pagas tú. Escríbenos por WhatsApp y te ayudamos.</p></details>
  <details><summary>¿Puedo llevar 2 de colores distintos?</summary><p>Claro. En la oferta de 2 puedes elegir color y talla distintos para cada conjunto.</p></details>
  <details><summary>¿De qué es la tela?</summary><p>Nuestra tela es de excelente calidad. Su composición es de 70% algodón, 20% poliéster y 10% spandex. Por eso nuestro conjunto es una prenda muy cómoda y muy fresca.</p></details>
  <details><summary>¿Encoge o se pone motosa?</summary><p>No se encoge al lavar, no transparenta y no motea.</p></details>
  <details><summary>¿Qué talla soy?</summary><p>Si normalmente usas S o M, elige S/M; si usas L o XL, elige L/XL. El corte es holgado a propósito. Mira la guía de tallas o escríbenos y te ayudamos.</p></details>
  <details><summary>¿Tienen tienda física?</summary><p>No, somos una tienda 100% online. Despachamos desde Medellín a toda Colombia.</p></details>
</section>

<section class="cierre">
  <div class="ph" data-foto="gris-cafe"></div>
  <div class="tx">
    <h2 class="serif">Tu próximo outfit favorito</h2>
    <p>Envío gratis · Pagas al recibir · Lleva 2 por $199.900</p>
    <a class="cta" href="#colores">Elegir mi color</a>
  </div>
</section>

<footer class="foot">
  <div class="logo">G CLOTHEX</div>
  Tienda online en Medellín, Colombia · Envío gratis · Pago contra entrega<br>
  Contacto: gclothex@gmail.com<br>
  © 2026 G Clothex
  <nav class="legal">
    <a href="https://www.gclothex.com/Politicas-de-envio-contra-entrega" target="_blank" rel="noopener">Política de envíos</a>
    <a href="https://www.gclothex.com/Pol%C3%ADticas-de-Reembolso" target="_blank" rel="noopener">Política de reembolso</a>
    <a href="https://www.gclothex.com/terminos-y-condiciones" target="_blank" rel="noopener">Términos y condiciones</a>
    <a href="https://www.gclothex.com/politicas-de-privacidad" target="_blank" rel="noopener">Política de privacidad</a>
  </nav>
</footer>

<div class="bar" id="bar"><button data-abrir-pedido><span>Ver mi pedido</span><span id="bar-tot">$0</span></button></div>

<div class="velo" id="velo"></div>

<!-- Ficha del color -->
<div class="hoja" id="ficha" role="dialog" aria-label="Detalle del producto">
  <button class="x" data-cerrar>×</button>
  <div class="gal" id="f-gal"></div><div class="dots" id="f-dots"></div>
  <div class="hb">
    <div class="kick" id="f-kick"></div>
    <h3 id="f-nombre"></h3>
    <div class="lbl">Talla</div>
    <div class="tallas" id="f-tallas"></div>
    <a href="#tallas" class="nota" style="display:block;text-align:left;color:var(--rosa);font-weight:600" data-cerrar>Ver guía de tallas</a>
    <div class="lbl">Cantidad</div>
    <button class="opc on" data-cant="1"><div><b>1 conjunto</b><small>Envío gratis</small></div><div class="pr">$129.900</div></button>
    <button class="opc" data-cant="2"><span class="tag">MÁS ELEGIDA</span><div><b>Lleva 2 y ahorra $59.900</b><small>El segundo puede ser de otro color</small></div><div><s>$259.800</s><div class="pr">$199.900</div></div></button>
    <div id="f-segundo" style="display:none">
      <div class="lbl" style="margin-top:6px">Tu segundo conjunto</div>
      <div class="col2"><select id="f2-color"></select><select id="f2-talla"><option>S/M</option><option>L/XL</option></select></div>
    </div>
    <button class="btn-rosa" id="f-comprar">Pedir ahora · $129.900</button>
    <div class="nota">Pagas en efectivo cuando te llegue</div>
    <button class="btn-line" id="f-agregar">Agregar al pedido y seguir viendo</button>
    <div class="saber">
      <b style="font-size:15px">Lo que tienes que saber</b>
      <ul style="margin-top:10px">
        <li>Buzo oversize + pantalón ancho del mismo color y talla.</li>
        <li>Tela 70% algodón, 20% poliéster, 10% spandex: suave y no transparenta.</li>
        <li>Envío gratis y pago contra entrega en toda Colombia.</li>
        <li>Llega en aproximadamente 3 a 5 días hábiles.</li>
      </ul>
    </div>
  </div>
</div>

<!-- Pedido -->
<div class="hoja" id="pedido" role="dialog" aria-label="Tu pedido">
  <button class="x" data-cerrar>×</button>
  <div id="p-cuerpo"></div>
</div>

`;

const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const cop=n=>"$"+Math.round(n).toLocaleString("es-CO");
const col=id=>CONFIG.colores.find(c=>c.id===id);
const img=(f,alt,extra="")=>`<img src="${CONFIG.img(f)}" alt="${alt||""}" loading="lazy" ${extra}>`;
if(!CONFIG.modoPrueba) $("#modo").remove();
$$("[data-foto]").forEach(e=>e.innerHTML=img(e.dataset.foto,""));
$("#vida").innerHTML=CONFIG.colores.map(c=>`<figure>${img("vida-"+c.id,CONFIG.producto+" "+c.nombre)}<figcaption>${c.nombre}</figcaption></figure>`).join("");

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
    const badge=ag?"Agotado":(q!=null&&q<=5?"¡Últimas "+q+"!":(c.nuevo?"¡Nuevo!":""));
    return `<div class="card"><div class="ph" style="position:relative;aspect-ratio:4/5">${img("card-"+c.id,CONFIG.producto+" "+c.nombre)}${badge?`<span class="badge">${badge}</span>`:""}</div><div class="bd"><h3>${CONFIG.producto} · ${c.nombre}</h3><p>${c.desc}</p><span class="pill">${cop(CONFIG.precios[1])}</span><div class="mini dos">o 2 por ${cop(CONFIG.precios[2])}</div><button class="btn-dark" data-ver="${c.id}" ${ag?"disabled":""}>${ag?"Agotado":"Ver y pedir"}</button></div></div>`;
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
