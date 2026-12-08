/* GS Inmobiliaria — lógica de la página (sin librerías) */
(() => {
const G = window.GS, P = G.propiedades;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cop = n => '$' + Math.round(n).toLocaleString('es-CO');
const m2 = n => n.toLocaleString('es-CO', {maximumFractionDigits: 2}) + ' m²';
const clamp = v => Math.max(0, Math.min(1, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const precio = p => p.precio ? cop(p.precio) : 'A consultar';
const GRADED = ['fachada','esquina','torres','piscina','plazoleta','acceso','aerea','sala-cocina','cocina','sala-comedor','estudio','alcoba-principal','pasillo'];
const img = (n, alt = '', sizes = '100vw', extra = '') => GRADED.includes(n)
  ? `<img src="img/${n}.webp" srcset="img/${n}-m.webp 1100w, img/${n}.webp 2200w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`
  : `<img src="img/${n}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;
const lines = arr => arr.map(t => `<span class="ln"><span>${t}</span></span>`).join('');

/* ---------------- WhatsApp y formulario ---------------- */
function setWA(p) {
  const msg = p ? `Hola GS Inmobiliaria, me interesa el ${p.titulo} de ${p.proyecto} (${p.zona}). ¿Me dan más información?`
                : 'Hola GS Inmobiliaria, quiero información sobre sus apartamentos.';
  const url = 'https://wa.me/' + G.whatsapp + '?text=' + encodeURIComponent(msg);
  $('wa').href = url; $('waBar').href = url; $('fp').value = p ? p.id : '';
}
$('waTxt').textContent = G.whatsappTexto;
$('fp').innerHTML = '<option value="">Todavía no sé</option>' + P.map(p => `<option value="${p.id}">${esc(p.titulo)} · ${esc(p.proyecto)}</option>`).join('');
$('frm').addEventListener('submit', e => { e.preventDefault(); $('ok').style.display = 'block'; e.target.querySelector('button').textContent = 'Solicitud enviada'; });

/* ---------------- portada ---------------- */
let filtro = 'todos';
function homeHTML() {
  const list = P.filter(p => filtro === 'todos' || p.tipo === filtro);
  return `
  <section class="hero" id="hero">
    <div class="ph" id="heroPh">${img('fachada', 'Torres de Cristtali en Ciudad Peldar, Envigado', '100vw', 'loading="eager" fetchpriority="high"')}</div>
    <span class="rl">Render ilustrativo</span>
    <div class="tx">
      <h1 class="split" data-rv>${lines(['Vivir alto', 'en Envigado'])}</h1>
      <div class="meta" data-rv>
        <dl><div><dt>Proyectos</dt><dd>${P.length}</dd></div><div><dt>Desde</dt><dd>${m2(Math.min(...P.map(p => p.area)))}</dd></div><div><dt>Zona</dt><dd>Ciudad Peldar</dd></div></dl>
        <span class="scrolldown"><i></i>Desliza</span>
      </div>
    </div>
  </section>

  <section class="sec"><div class="wrap intro">
    <span class="kicker" data-rv>GS Inmobiliaria</span>
    <div>
      <p class="big" data-rv>Apartamentos nuevos y cesiones en Ciudad Peldar, frente al C.C. Viva Envigado. Cada proyecto se puede <em>recorrer desde aquí</em>: la fachada, el piso, el plano y cada espacio.</p>
    </div>
  </div></section>

  <section class="sec" id="proyectos" style="padding-top:0"><div class="wrap">
    <div class="ph-head"><div><span class="kicker">Proyectos disponibles</span><h2 class="split" data-rv>${lines(['Elige el tuyo'])}</h2></div>
      <div class="filters" role="group" aria-label="Filtrar proyectos">
        ${[['todos','Todos'],['nuevo','Proyecto nuevo'],['cesion','Cesión de derechos']].map(([k,t]) => `<button data-f="${k}" aria-pressed="${filtro===k}">${t}</button>`).join('')}
      </div></div>
    <div class="props">${list.map(p => `
      <a class="prop" href="#${p.id}" data-cur="Ver">
        <div class="pm mask ${p.portada === 'vittrio-sala' ? 'small' : ''}" data-rv-mask>${img(p.portada, '', '(max-width:860px) 100vw, 60vw')}</div>
        <div class="pt" data-rv>
          <small>${esc(p.etiqueta)} · ${esc(p.proyecto)}${p.torre ? ' · ' + esc(p.torre) : ''}</small>
          <h3>${esc(p.proyecto)} <em>${esc(p.nombre)}</em></h3>
          <p>${esc(p.resumen)}</p>
          <div class="facts"><div><b>${m2(p.area)}</b><span>Área</span></div><div><b>${p.alcobas}</b><span>Alcobas</span></div><div><b>${p.banos}</b><span>Baños</span></div></div>
          <span class="link">Recorrer el apartamento <i>→</i></span>
        </div>
      </a>`).join('')}
    </div>
  </div></section>

  ${locHTML()}

  <section class="sec" id="servicios"><div class="wrap">
    <span class="kicker">Acompañamiento</span>
    <h2 class="split" data-rv>${lines(['De la primera visita', 'a la entrega de llaves'])}</h2>
    <div class="svc">
      <div data-rv><h3>Visita guiada</h3><p>Te mostramos el apartamento modelo y las zonas comunes, a tu ritmo.</p></div>
      <div data-rv><h3>Crédito</h3><p>Revisamos contigo la cuota inicial, el plazo y las opciones con los bancos.</p></div>
      <div data-rv><h3>Cesiones</h3><p>Si compras una cesión de derechos, te guiamos en el traspaso con la constructora.</p></div>
      <div data-rv><h3>Trámites</h3><p>Promesa de compraventa, escrituración y entrega, con alguien que responde.</p></div>
    </div>
  </div></section>`;
}
function locHTML() {
  return `<section class="sec loc" id="ubicacion"><div class="wrap">
    <span class="kicker" style="color:#a9a49a">Ubicación</span>
    <h2 class="split" data-rv>${lines(['Ciudad Peldar,', 'en el centro de todo'])}</h2>
    <p class="lead" data-rv>Frente al C.C. Viva Envigado y a minutos de la estación Envigado del Metro, con colegios, universidades y clínicas alrededor.</p>
    <div class="locg">
      <div class="mask" data-rv-mask>${img('aerea', 'Vista aérea del conjunto en Ciudad Peldar', '(max-width:860px) 100vw, 60vw')}</div>
      <div class="near">${G.cerca.map(([t, l]) => `<div data-rv><h4>${t}</h4><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
  </div></section>`;
}

/* ---------------- página de proyecto ---------------- */
function propHTML(p) {
  const cine = !!p.plan;
  const specs = [['Área construida', m2(p.area)], ['Área privada', p.privada ? m2(p.privada) : null], ['Alcobas', p.alcobas], ['Baños', p.banos], ['Piso', p.piso], ['Estrato', p.estrato], ['Parqueadero', p.parqueadero], ['Administración', p.admin ? cop(p.admin) : null], ['Entrega', p.entrega]];
  const strip = [['Área', m2(p.area)], ['Alcobas', p.alcobas], ['Baños', p.banos], ['Piso', p.piso], ['Estrato', p.estrato], ['Precio', p.precio ? cop(p.precio) : null]];
  return `
  ${cine ? `<section class="stage" id="stage" aria-label="Recorrido del apartamento"><div class="pin" id="pin"></div></section>` : ''}

  <section class="sec ph1" ${cine ? '' : 'style="padding-top:140px"'}><div class="wrap">
    <span class="kicker">${esc(p.etiqueta)} · ${esc(p.zona)}</span>
    <div class="ptitle">
      <h1 class="split" data-rv>${lines([esc(p.proyecto), `<em>${esc(p.nombre)}</em>`])}</h1>
      <p data-rv>${esc(p.resumen)}</p>
    </div>
    <dl class="strip" data-rv>${strip.map(([k, v]) => `<div><dt>${k}</dt><dd class="${v == null ? 'tbd' : ''}">${v == null ? 'Por confirmar' : esc(v)}</dd></div>`).join('')}</dl>
  </div></section>

  ${p.video ? `<section class="sec" style="padding-top:0"><div class="wrap vit">
    <div><span class="kicker">Lo mejor de este apartamento</span><h2 class="split" data-rv>${lines(['Una cesión', 'que vale la pena'])}</h2>
      <ul class="pts">${p.puntos.map(x => `<li data-rv>${esc(x)}</li>`).join('')}</ul></div>
    <div class="phone" data-rv><video src="img/${p.video}" controls playsinline muted autoplay loop preload="metadata" aria-label="Video del apartamento"></video></div>
  </div></section>` : ''}

  ${p.tour360 ? `<section class="sec" style="padding-top:0"><div class="wrap">
    <span class="kicker">Recorrido 360°</span>
    <h2 class="split" data-rv>${lines(['Camina el apartamento', 'sin salir de aquí'])}</h2>
    <div class="tour" id="tour" data-rv>
      ${img(p.fotos[0] ? p.fotos[0][0] : p.portada, '', '100vw', 'class="poster"')}
      <button class="play" id="tourPlay"><i>360°</i><span>Entrar al recorrido</span></button>
      <div class="tbar"><button id="tourFull">Pantalla completa</button></div>
    </div>
    <p class="tnote">Recorrido virtual del apartamento modelo. Arrastra para mirar alrededor y toca el piso para avanzar.</p>
  </div></section>` : ''}

  ${p.fotos.length ? `<section class="sec" style="padding-top:0">
    <div class="wrap"><span class="kicker">Galería</span><h2 class="split" data-rv>${lines(['Así es por dentro'])}</h2></div>
    <div class="galx" id="galx" data-cur="Arrastra">${p.fotos.map(([f, t, d], i) => `
      <figure><div class="mask" data-rv-mask>${img(f, t, '(max-width:700px) 84vw, 60vw', `data-i="${i}"`)}</div>
      <figcaption><b>${esc(t)}</b><span>${esc(d)}</span></figcaption></figure>`).join('')}</div>
    <div class="wrap galnav"><span class="ct2">Fotos reales del apartamento modelo · <span id="galN">1</span> / ${p.fotos.length}</span>
      <div class="arr"><button id="gp" aria-label="Foto anterior">←</button><button id="gn" aria-label="Foto siguiente">→</button></div></div>
  </section>` : ''}

  ${p.plan ? `<section class="sec" style="padding-top:0"><div class="wrap">
    <span class="kicker">Planta</span>
    <h2 class="split" data-rv>${lines(['Cada espacio', 'con su medida'])}</h2>
    <div class="plang">
      <div class="planbox" id="planbox" data-rv data-cur="Ampliar">${img(p.plan, 'Plano amoblado del ' + p.titulo, '(max-width:900px) 100vw, 60vw')}
        ${p.zonas.map(([, , r], i) => `<div class="hz" data-i="${i}" style="left:${r[0] / p.planW * 100}%;top:${r[1] / p.planH * 100}%;width:${(r[2] - r[0]) / p.planW * 100}%;height:${(r[3] - r[1]) / p.planH * 100}%"></div>`).join('')}
      </div>
      <div data-rv>${p.zonas.length ? `<ul class="rooms">${p.zonas.map(([n, m], i) => `<li><button data-i="${i}"><b>${esc(n)}</b><span>${esc(m)}</span></button></li>`).join('')}</ul>` :
        `<p class="lead" style="margin-top:0">${m2(p.area)} construidos${p.privada ? ' y ' + m2(p.privada) + ' privados' : ''}. ${p.alcobas} alcobas, ${p.banos} baños, ${p.extras.slice(0, 3).join(', ').toLowerCase()}.</p>`}
        <p style="margin-top:26px"><button class="btn ghost" id="planOpen">Ver plano en grande</button></p></div>
    </div>
  </div></section>` : ''}

  <section class="sec" style="padding-top:0"><div class="wrap specs">
    <div class="price" data-rv><span class="kicker">Ficha</span><small>Precio de venta</small><div class="v">${precio(p)}</div>
      <p>${p.precio ? 'Valor de venta del inmueble.' : 'Precio, formas de pago y disponibilidad con tu asesor.'}</p>
      <a class="btn" href="#inicio" data-go="contacto">Agendar visita</a></div>
    <div data-rv><table class="tbl"><tbody>${specs.map(([k, v]) => `<tr><th>${k}</th><td class="${v == null ? 'tbd' : ''}">${v == null ? 'Por confirmar' : esc(v)}</td></tr>`).join('')}</tbody></table>
      <div class="inc">${p.extras.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
  </div></section>

  ${p.proyecto === 'Cristtali' ? `<section class="sec" style="padding-top:0"><div class="wrap">
    <span class="kicker">Zonas comunes</span><h2 class="split" data-rv>${lines(['Más de diez espacios', 'para compartir'])}</h2>
    <div class="zcg">${G.zonasComunes.map(([f, t]) => `<figure><div class="mask" data-rv-mask>${img(f, t, '(max-width:700px) 100vw, 50vw')}</div><figcaption>${esc(t)}<span>Render ilustrativo</span></figcaption></figure>`).join('')}</div>
  </div></section>` : ''}

  ${locHTML()}

  <section class="sec"><div class="wrap sim">
    <div><span class="kicker">Simulador</span><h2 class="split" data-rv>${lines(['¿Cuánto pagarías', 'al mes?'])}</h2>
      <p class="lead">Cálculo de referencia con cuota fija en pesos. La tasa y la aprobación las define tu banco.</p>
      <div class="ctrl">
        <label for="sv"><span>Valor del inmueble</span><input id="sv" type="number" inputmode="numeric" min="50000000" step="1000000" placeholder="Escribe el valor" value="${p.precio || ''}"></label>
        <label for="si"><span>Cuota inicial <output id="oi"></output></span><input id="si" type="range" min="20" max="60" step="5" value="30"></label>
        <label for="sp"><span>Plazo <output id="op"></output></span><input id="sp" type="range" min="5" max="30" step="1" value="20"></label>
        <label for="st"><span>Tasa efectiva anual <output id="ot"></output></span><input id="st" type="range" min="8" max="18" step="0.25" value="12"></label>
      </div></div>
    <div class="res" aria-live="polite"><small>Cuota mensual estimada</small><div class="v" id="cq">—</div>
      <dl><dt>Cuota inicial</dt><dd id="ri">—</dd><dt>Monto a financiar</dt><dd id="rf">—</dd><dt>Ingresos sugeridos</dt><dd id="rg">—</dd></dl></div>
  </div></section>`;
}

/* ---------------- escena: atardecer → piso encendido → maqueta → plano → interior ---------------- */
const FR = 2200 / 1254;
function bandPts(k) {
  const X = x => 34 + x / 466 * 26, Y = y => y / 900 * 88, L = [55, 24.5], C = [290, 34], R = [405, 31.4], b = 815;
  const row = n => [[L[0], b - n * L[1]], [C[0], b - n * C[1]], [R[0], b - n * R[1]]];
  return [...row(k - 1), ...row(k).reverse()].map(([x, y]) => [+X(x).toFixed(2), +Y(y).toFixed(2)]);
}
let st = null, cur = null, hintOn = true, hintT = 0;
function buildStage(p) {
  const xs = bandPts(p.piso - 4), pts = xs.map(a => a.join(',')).join(' '), cp = 'polygon(' + xs.map(([x, y]) => x + '% ' + y + '%').join(',') + ')';
  const bx = (xs[0][0] + xs[2][0]) / 2 + 2, by = xs.reduce((a, c) => a + c[1], 0) / xs.length, tx = xs[2][0], ty = (xs[2][1] + xs[3][1]) / 2;
  const int = p.fotos[0] || null, r = p.planW / p.planH;
  $('pin').innerHTML = `<div class="bar" id="bar"></div>
  <div class="L" id="lf"><div class="cover" id="cv" style="--r:${FR}">
    <img id="fimg" src="img/fachada.webp" srcset="img/fachada-m.webp 1100w, img/fachada.webp 2200w" sizes="(max-width:700px) 260vw, 120vw" alt="Fachada de la ${esc(p.torre)}">
    <div class="dusk" id="dusk"></div>
    <img class="lit" id="lit" src="img/fachada.webp" alt="" style="clip-path:${cp}">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon id="band" points="${pts}" fill="#ffb978" fill-opacity="0" stroke="#ffe2c4" stroke-width="1.5" stroke-opacity="0" vector-effect="non-scaling-stroke"/></svg>
    <div class="fcard" id="fcard" style="--lx:${tx}%;--ly:${ty}%;--cx:${xs[4][0]}%;--cy:${xs[4][1]}%"><small>Piso ${p.piso} · ${esc(p.torre)}</small><b>${esc(p.titulo)}</b><span>${m2(p.area)} · ${p.alcobas} alcobas · ${p.banos} baños</span><em>${precio(p)}</em></div>
  </div></div>
  <div class="L slabL" id="ls"><div class="glow" id="glow"></div><div class="slab" id="slab" style="--r:${r}"><img src="img/${p.plan}.webp" alt="Plano del ${esc(p.titulo)} como maqueta"><i class="eb"></i><i class="er"></i></div></div>
  ${int ? `<div class="L intL" id="li"><img id="iimg" src="img/${int[0]}.webp" srcset="img/${int[0]}-m.webp 1000w, img/${int[0]}.webp 1920w" sizes="100vw" alt="${esc(int[1])}"></div>` : ''}
  <span class="rlbl" id="rlbl">Render ilustrativo</span>
  <div class="caps">
    <div class="cap on"><small>${esc(p.proyecto)} · ${esc(p.zona)}</small><h3>${esc(p.titulo)}</h3><p>Baja para encontrar tu piso en el edificio.</p></div>
    <div class="cap"><small>${esc(p.torre)}</small><h3>Piso ${p.piso}</h3><p>${p.piso >= 18 ? 'Piso alto: vista abierta sobre Envigado y el valle.' : 'Altura media: buena vista y lejos del ruido de la calle.'}</p></div>
    <div class="cap"><small>${esc(p.titulo)} · Piso ${p.piso}</small><h3>${m2(p.area)}</h3><p>${p.alcobas} alcobas, ${p.banos} baños y ${p.extras.slice(0, 3).join(', ').toLowerCase()}.</p><button class="btn light vp" data-plan>Ver plano en grande</button></div>
    ${int ? `<div class="cap"><small>Apartamento modelo · foto real</small><h3>${esc(int[1])}</h3><p>${esc(int[2])}</p></div>` : ''}
  </div>
  <nav class="rail" aria-label="Etapas del recorrido"><button data-t=".03"><span>Edificio</span><i></i></button><button data-t=".3"><span>Piso ${p.piso}</span><i></i></button><button data-t="${int ? '.75' : '.95'}"><span>Plano</span><i></i></button>${int ? '<button data-t=".97"><span>Interior</span><i></i></button>' : ''}</nav>
  <div class="hint" id="hint" role="note"><div class="hand"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M19 23V9a3 3 0 0 1 6 0v11l1.2-.4a3 3 0 0 1 3.8 2.2l.1.5.9-.3a3 3 0 0 1 3.8 2.3l.1.6.6-.1a3 3 0 0 1 3.5 3V34c0 6-4.5 10-10.5 10h-2.2c-3.6 0-6.9-2-8.6-5.2l-5-9.4a3 3 0 0 1 4.6-3.7L19 28z" fill="#fff" stroke="#171614" stroke-width="2" stroke-linejoin="round"/></svg></div><p><b>Desliza hacia arriba</b><span>Baja con el scroll</span></p></div>`;
  st = {bx, by, r, int: !!int, cv: $('cv'), fimg: $('fimg'), dusk: $('dusk'), lit: $('lit'), band: $('band'), fcard: $('fcard'), lf: $('lf'), ls: $('ls'), slab: $('slab'), glow: $('glow'), li: $('li'), iimg: $('iimg'),
    caps: [...$('pin').querySelectorAll('.cap')], rail: [...$('pin').querySelectorAll('.rail button')]};
  $('stage').style.height = int ? '580vh' : '460vh'; hintOn = true;
  $('pin').querySelector('.rail').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const S = $('stage');
    scrollTo({top: S.offsetTop + (+b.dataset.t) * (S.offsetHeight - innerHeight), behavior: 'smooth'}); });
}
function renderStage() {
  if (!st || !$('stage')) return;
  const S = $('stage'), r = S.getBoundingClientRect(), p = clamp(-r.top / (S.offsetHeight - innerHeight));
  if (r.bottom < 0 || r.top > innerHeight) return;
  const seg = (a, b) => clamp((p - a) / (b - a)), mob = innerWidth < 700, K = st.int ? 1 : 1.27, q = (a, b) => seg(a / K, b / K);
  $('bar').style.width = p * 100 + '%'; $('hint').style.opacity = hintOn && p < .97 ? 1 : 0;
  /* 1. cae la tarde */
  const dk = ease(q(0, .12));
  st.fimg.style.filter = `brightness(${lerp(1, .62, dk)}) saturate(${lerp(1, .8, dk)}) contrast(${lerp(1, 1.1, dk)})`;
  st.dusk.style.opacity = dk;
  /* 2. se enciende el piso */
  const on = ease(q(.1, .2));
  st.lit.style.opacity = on; st.band.setAttribute('fill-opacity', (.22 * on).toFixed(3)); st.band.setAttribute('stroke-opacity', (.9 * on).toFixed(3));
  /* 3. la cámara entra al piso */
  const z = ease(q(.22, .42)), push = ease(q(.4, .5));
  st.fcard.style.opacity = on * clamp(1 - z * 2.2);
  const cv = st.cv, W = cv.offsetWidth, H = cv.offsetHeight, sc = lerp(1.03, 1.1, dk) * lerp(1, mob ? 2.6 : 4.2, z) * lerp(1, 1.9, push), zz = Math.min(1, z + push);
  cv.style.transform = `translate(-50%,-50%) translate(${-(st.bx - 50) / 100 * W * sc * zz}px,${-(st.by - 50) / 100 * H * sc * zz}px) scale(${sc})`;
  st.lf.style.opacity = 1 - ease(q(.46, .54));
  /* 4. la losa sale de canto y gira como maqueta */
  const lv = ease(q(.44, .62)), sh = q(.44, .5);
  st.ls.style.opacity = sh; st.ls.style.visibility = sh > 0 ? 'visible' : 'hidden';
  /* 5. se acuesta de frente para leer el plano */
  const fl = ease(q(.62, .7)), dv = st.int ? ease(q(.8, .92)) : 0;
  const sw = st.slab.offsetWidth, sh2 = sw / st.r, fit = Math.min(innerWidth * (mob ? .96 : .9) / sw, (innerHeight - (mob ? 0 : 120)) * (mob ? .52 : .78) / sh2), sx = innerWidth >= 1100 ? fl * (1 - dv) * 9 : 0;
  const rx = lerp(lerp(84, 54, lv), 0, fl) + dv * 22, rz = lerp(0, mob ? -14 : -28, lv) * (1 - fl), ss = lerp(.9, 1, lv) * lerp(1, fit, fl) * lerp(1, mob ? 2.6 : 3, dv), ty = lerp(lerp(0, mob ? -9 : -4, lv), mob ? -13 : 1.5, fl) + dv * -4;
  st.slab.style.transform = `translate(${sx}vw,${ty}vh) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${ss})`;
  st.glow.style.opacity = lv * (1 - fl * .6) * (1 - dv);
  /* 6. entra a la sala y aterriza en la foto real */
  if (st.int) { const io = ease(q(.85, .94)); st.li.style.opacity = io; st.li.style.visibility = io > 0 ? 'visible' : 'hidden'; st.iimg.style.transform = `scale(${lerp(1.18, 1, ease(q(.85, 1)))})`; }
  const ci = p < .13 / K ? 0 : p < .45 / K ? 1 : (st.int && p >= .88) ? 3 : 2;
  st.caps.forEach((c, i) => c.classList.toggle('on', i === ci)); st.rail.forEach((b, i) => b.classList.toggle('on', i === ci));
  $('rlbl').style.opacity = ci < 2 ? .7 : 0;
}

/* ---------------- interacción de la página de proyecto ---------------- */
let lbList = [], lbIdx = 0, lbZ = 1;
function openLB(list, i, plan) {
  lbList = list; lbIdx = i; lbZ = 1; $('lb').classList.toggle('photo', !plan); $('lb').classList.add('on'); document.body.style.overflow = 'hidden';
  ['lbPrev', 'lbNext'].forEach(id => $(id).style.display = list.length > 1 ? '' : 'none'); ['lbIn', 'lbOut'].forEach(id => $(id).style.display = plan ? '' : 'none');
  showLB(); $('lbX').focus();
}
function showLB() { const [src, t, d] = lbList[lbIdx]; $('lbI').src = src; $('lbI').alt = t; $('lbT').textContent = t; $('lbP').textContent = d || ''; $('lbI').style.setProperty('--z', lbZ); }
function closeLB() { $('lb').classList.remove('on'); document.body.style.overflow = ''; }
$('lbX').onclick = closeLB; $('lbPrev').onclick = () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; showLB(); }; $('lbNext').onclick = () => { lbIdx = (lbIdx + 1) % lbList.length; showLB(); };
$('lbIn').onclick = () => { lbZ = Math.min(3, lbZ + .5); showLB(); }; $('lbOut').onclick = () => { lbZ = Math.max(1, lbZ - .5); showLB(); };
addEventListener('keydown', e => { if (!$('lb').classList.contains('on')) return; if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') $('lbNext').click(); if (e.key === 'ArrowLeft') $('lbPrev').click(); });

function wireProp(p) {
  const planOpen = () => openLB([['img/' + p.plan + '.webp', p.titulo + ' · ' + m2(p.area), 'Usa + y − o pellizca para ver los detalles.']], 0, true);
  if ($('planOpen')) $('planOpen').onclick = planOpen;
  if ($('planbox')) $('planbox').onclick = planOpen;
  if ($('pin')) $('pin').addEventListener('click', e => { if (e.target.closest('[data-plan]')) planOpen(); });
  /* plano por zonas */
  const hz = [...document.querySelectorAll('.hz')], rb = [...document.querySelectorAll('.rooms button')];
  const pick = i => { hz.forEach((h, j) => h.classList.toggle('on', j === i)); rb.forEach((b, j) => b.classList.toggle('on', j === i)); };
  rb.forEach((b, i) => { b.onmouseenter = () => pick(i); b.onfocus = () => pick(i); b.onclick = () => pick(i); });
  /* recorrido 360 incrustado */
  if ($('tourPlay')) $('tourPlay').onclick = () => {
    const t = $('tour');
    /* en la vista previa de Claude la página corre dentro de un marco que bloquea sitios externos:
       ahí mostramos un aviso en vez de un cuadro negro. Publicada en su dominio, se incrusta normal. */
    if (window.top !== window.self) {
      $('tourPlay').innerHTML = '<i>360°</i><span>El recorrido se ve aquí mismo en la página publicada</span>';
      if (!$('tourAlt')) t.insertAdjacentHTML('beforeend', `<a id="tourAlt" class="btn light" href="${p.tour360}" target="_blank" rel="noopener" style="position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:3">Probarlo en otra pestaña</a>`);
      return;
    }
    const f = document.createElement('iframe');
    f.src = p.tour360; f.title = 'Recorrido 360° del ' + p.titulo; f.allow = 'fullscreen; xr-spatial-tracking; vr'; f.setAttribute('allowfullscreen', '');
    t.appendChild(f); t.classList.add('on'); $('tourPlay').remove();
  };
  if ($('tourFull')) $('tourFull').onclick = () => { const t = $('tour'), on = !t.classList.contains('full'); t.classList.toggle('full', on); $('tourFull').textContent = on ? 'Cerrar' : 'Pantalla completa'; document.body.style.overflow = on ? 'hidden' : ''; };
  /* galería */
  const gx = $('galx');
  if (gx) {
    const figs = [...gx.children], list = p.fotos.map(([f, t, d]) => ['img/' + f + '.webp', t, d]);
    const idx = () => { let best = 0, bd = 1e9; figs.forEach((f, i) => { const d = Math.abs(f.getBoundingClientRect().left - gx.getBoundingClientRect().left - parseFloat(getComputedStyle(gx).paddingLeft)); if (d < bd) { bd = d; best = i; } }); return best; };
    const go = i => { i = Math.max(0, Math.min(figs.length - 1, i)); gx.scrollTo({left: figs[i].offsetLeft - parseFloat(getComputedStyle(gx).paddingLeft), behavior: 'smooth'}); };
    $('gp').onclick = () => go(idx() - 1); $('gn').onclick = () => go(idx() + 1);
    gx.addEventListener('scroll', () => { $('galN').textContent = idx() + 1; }, {passive: true});
    gx.addEventListener('click', e => { const im = e.target.closest('img[data-i]'); if (im && !gx.dataset.dragged) openLB(list, +im.dataset.i); });
    let d = null;
    gx.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; d = {x: e.clientX, l: gx.scrollLeft}; gx.dataset.dragged = ''; gx.style.scrollSnapType = 'none'; });
    addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) gx.dataset.dragged = '1'; gx.scrollLeft = d.l - dx; });
    addEventListener('pointerup', () => { if (!d) return; d = null; gx.style.scrollSnapType = ''; setTimeout(() => { gx.dataset.dragged = ''; }, 50); });
  }
  /* simulador */
  const sim = () => {
    const V = +$('sv').value || 0, ini = +$('si').value / 100, n = +$('sp').value * 12, ea = +$('st').value / 100, im = (1 + ea) ** (1 / 12) - 1, F = V * (1 - ini), q = F * im / (1 - (1 + im) ** -n);
    $('oi').textContent = Math.round(ini * 100) + '%'; $('op').textContent = $('sp').value + ' años'; $('ot').textContent = (ea * 100).toFixed(2).replace('.', ',') + '%';
    $('cq').textContent = V ? cop(q) : '—'; $('ri').textContent = V ? cop(V * ini) : '—'; $('rf').textContent = V ? cop(F) : '—'; $('rg').textContent = V ? cop(q / .3) + '/mes' : '—';
  };
  ['sv', 'si', 'sp', 'st'].forEach(i => $(i).addEventListener('input', sim)); sim();
}

/* ---------------- revelados, cursor y cabecera ---------------- */
let io;
function observe() {
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px', threshold: .08});
  document.querySelectorAll('[data-rv],[data-rv-mask]').forEach(el => { if (reduce) el.classList.add('in'); else io.observe(el); });
  document.querySelectorAll('[data-rv-mask]').forEach(el => el.classList.add('mask'));
}
const curEl = $('cur');
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  curEl.style.left = e.clientX + 'px'; curEl.style.top = e.clientY + 'px';
  const t = e.target.closest && e.target.closest('[data-cur]');
  curEl.classList.toggle('on', !!t); if (t) curEl.textContent = t.dataset.cur;
}, {passive: true});

let lastY = 0, tick = false;
function onScroll() {
  tick = false; const y = scrollY, hd = $('hd');
  const heroH = $('hero') ? $('hero').offsetHeight - 80 : 0;
  const stageOn = $('stage') && $('stage').getBoundingClientRect().bottom > 80;
  hd.classList.toggle('solid', cur ? !stageOn : y > heroH);
  hd.classList.toggle('hide', y > lastY + 4 && y > 300 && !$('lb').classList.contains('on')); if (y < lastY - 4) hd.classList.remove('hide');
  lastY = y;
  $('mbar').classList.toggle('on', !!cur && y > innerHeight * .6 && !stageOn);
  const ph = $('heroPh'); if (ph && y < innerHeight) { ph.style.transform = `translateY(${y * .3}px) scale(${1 + y / innerHeight * .08})`; }
  renderStage();
}
/* la mano: se esconde al bajar y vuelve si la persona deja de bajar 4,5 s dentro del recorrido */
function armHint() {
  clearTimeout(hintT);
  hintT = setTimeout(() => { if (st && $('stage')) { hintOn = true; renderStage(); } }, 4500);
}
addEventListener('scroll', () => { if (st && scrollY > 10) { hintOn = false; armHint(); } if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, {passive: true});
addEventListener('resize', () => requestAnimationFrame(onScroll));

/* ---------------- navegación con telón ---------------- */
let first = true;
function route() {
  const id = location.hash.slice(1), p = P.find(x => x.id === id) || null;
  const swap = () => {
    cur = p; st = null; document.body.classList.toggle('is-p', !!p);
    $('app').innerHTML = p ? propHTML(p) : homeHTML();
    if (p) { if (p.plan) buildStage(p); wireProp(p); }
    else {
      document.querySelector('.filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filtro = b.dataset.f; route.keep = scrollY; swapHome(); });
    }
    setWA(p); observe(); scrollTo(0, 0); lastY = 0; $('hd').classList.remove('hide'); onScroll();
    document.title = p ? `${p.titulo} · ${p.proyecto} | GS Inmobiliaria` : 'GS Inmobiliaria · Apartamentos en Envigado';
  };
  if (first || reduce) { first = false; swap(); return; }
  const c = $('curtain'); $('curtainT').textContent = p ? p.proyecto + ' ' + p.nombre : 'GS';
  c.classList.remove('out'); c.classList.add('in');
  setTimeout(() => { swap(); c.classList.remove('in'); c.classList.add('out'); }, 750);
}
function swapHome() {
  const y = scrollY; $('app').innerHTML = homeHTML();
  document.querySelector('.filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filtro = b.dataset.f; swapHome(); });
  observe(); document.querySelectorAll('#proyectos [data-rv],#proyectos [data-rv-mask],#proyectos .split').forEach(el => el.classList.add('in')); scrollTo(0, y);
}
addEventListener('hashchange', route);
$('back').onclick = () => { location.hash = 'inicio'; };
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]'); if (!a) return; e.preventDefault();
  const go = a.dataset.go;
  if (go !== 'contacto' && cur) { location.hash = 'inicio'; setTimeout(() => $(go)?.scrollIntoView({behavior: 'smooth'}), 1300); return; }
  $(go)?.scrollIntoView({behavior: 'smooth'});
});
route();
})();
