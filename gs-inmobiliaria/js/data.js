/* =====================================================================
   GS Inmobiliaria — datos de las propiedades
   Edita este archivo para agregar o cambiar apartamentos.
   - precio, admin, estrato, parqueadero: pon el valor real o deja null
     (null muestra "A consultar" / "Por confirmar").
   - piso: el piso que se ilumina en la fachada.
   - tour360: link de Matterport; se muestra incrustado dentro de la página.
   - zonas: rectángulos [x0,y0,x1,y1] en píxeles sobre la imagen del plano.
   ===================================================================== */
window.GS = {
  marca: 'GS Inmobiliaria',
  whatsapp: '573000000000',            // número real sin + ni espacios
  whatsappTexto: '+57 300 000 0000',  // como se muestra en pantalla (número de ejemplo)

  propiedades: [
    {
      id: 'cristtali-tipo-s',
      tipo: 'nuevo',
      etiqueta: 'Apartamento modelo',
      nombre: 'Tipo S',
      titulo: 'Apartamento Tipo S',
      proyecto: 'Cristtali',
      torre: 'Torre Oriental',
      zona: 'Ciudad Peldar, Envigado',
      portada: 'fachada',
      area: 77.7, privada: 71.7, alcobas: 3, banos: 2, piso: 15,
      precio: null, admin: null, estrato: null, parqueadero: null,
      entrega: 'Terminado',
      extras: ['Estudio', 'Vestier', 'Balcón', 'Zona de ropas', 'Altura libre 2,60 m'],
      resumen: 'Tres alcobas, estudio y un salón-comedor abierto al balcón, con la cocina integrada por una barra de desayuno.',
      plan: 'plan-s', planW: 1193, planH: 795,
      tour360: 'https://my.matterport.com/show/?m=rofpJ8foBTL&play=1&qs=1&brand=0&help=0&title=0',
      zonas: [
        ['Salón-comedor', '2,35 × 3,73 m', [812, 298, 1155, 515]],
        ['Cocina', '2,50 × 2,55 m', [832, 548, 1155, 760]],
        ['Balcón', '1,30 × 3,48 m', [812, 168, 1135, 290]],
        ['Alcoba principal', '4,00 × 3,13 m', [40, 250, 290, 540]],
        ['Alcoba 2', '3,00 × 2,50 m', [327, 168, 555, 432]],
        ['Alcoba 3', '3,00 × 2,50 m', [565, 168, 800, 432]],
        ['Estudio', '0,60 × 2,25 m', [600, 548, 830, 598]],
        ['Baño principal', '1,60 × 2,60 m', [138, 548, 280, 690]],
        ['Vestier', '1,60 × 1,70 m', [290, 548, 445, 690]],
        ['Baño social', '2,30 × 1,60 m', [455, 548, 570, 690]],
        ['Ropas', '1,60 × 1,55 m', [678, 606, 825, 760]]
      ],
      fotos: [
        ['sala-cocina', 'Sala, comedor y cocina', 'Barra de desayuno integrada y salida directa al balcón.'],
        ['cocina', 'Cocina', 'Mesón con barra, horno empotrado y espacio para nevera grande.'],
        ['sala-comedor', 'Salón-comedor', 'Luz natural de pared a pared y vista a zona verde.'],
        ['estudio', 'Estudio', 'Mueble de trabajo empotrado camino a las alcobas.'],
        ['pasillo', 'Circulación', 'Pasillo de alcobas con el estudio integrado.'],
        ['alcoba-principal', 'Alcoba principal', '4,00 × 3,13 m, con vestier y baño privado.']
      ]
    },
    {
      id: 'cristtali-tipo-p',
      tipo: 'nuevo',
      etiqueta: 'El más amplio de la torre',
      nombre: 'Tipo P',
      titulo: 'Apartamento Tipo P',
      proyecto: 'Cristtali',
      torre: 'Torre Oriental',
      zona: 'Ciudad Peldar, Envigado',
      portada: 'esquina',
      area: 91.9, privada: 83.67, alcobas: 3, banos: 3, piso: 20,
      precio: null, admin: null, estrato: null, parqueadero: null,
      entrega: 'Terminado',
      extras: ['Estudio', 'Despensa', 'Vestier', 'Balcón', 'Altura libre 2,60 m'],
      resumen: 'El apartamento de mayor área de la torre: tres alcobas con tres baños, estudio, despensa y balcón.',
      plan: 'plan-p', planW: 1241, planH: 630,
      tour360: 'https://my.matterport.com/show/?m=eCd12TdNZNU&play=1&qs=1&brand=0&help=0&title=0',
      zonas: [],
      fotos: []
    },
    {
      id: 'vittrio-78',
      tipo: 'cesion',
      etiqueta: 'Cesión de derechos',
      nombre: '78 m²',
      titulo: 'Apartamento de 78 m²',
      proyecto: 'Vittrio',
      torre: '',
      zona: 'Ciudad Peldar, Envigado',
      portada: 'vittrio-sala',
      area: 78, privada: null, alcobas: 3, banos: 2, piso: null,
      precio: null, admin: null, estrato: null, parqueadero: null,
      entrega: null,
      extras: ['Estudio', 'Balcón', 'Zona de ropas'],
      resumen: 'Cesión de derechos en Vittrio, con la mejor ubicación dentro del proyecto y altura con buenas visuales.',
      video: 'vittrio.mp4',
      puntos: ['Súper localización en el Área Metropolitana', 'La mejor ubicación dentro del proyecto', 'Tamaño de apartamento ideal', 'Altura y visuales de primera'],
      zonas: [], fotos: []
    }
  ],

  zonasComunes: [
    ['piscina', 'Zona de piscinas'],
    ['plazoleta', 'Plazoleta exterior'],
    ['acceso', 'Portería y acceso'],
    ['aerea', 'El conjunto desde el aire']
  ],

  cerca: [
    ['Comercio', ['C.C. Viva Envigado', 'Éxito, IKEA y Homecenter', 'Calle Jardín y Calle Buena Mesa']],
    ['Transporte', ['Estación Envigado del Metro', 'Av. Las Vegas y Simón Bolívar', 'Autopista Sur']],
    ['Educación', ['Universidad EAFIT', 'Universidad CES', 'Universidad de Envigado']],
    ['Salud', ['Clínica Las Américas del Sur', 'Clínica Las Vegas', 'Hospital Manuel Uribe Ángel']]
  ]
};
