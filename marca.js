window.MARCA = {
  clave: "bellezareu.demo",
  nombre: "Belleza_Reu",
  lema: "Belleza y Estilo",
  ciudad: "Retalhuleu",
  whatsapp: "50238110357",
  telefono: "3811-0357",
  instagram: "https://www.instagram.com/belleza_reu/",
  tiktok: "https://www.tiktok.com/@belleza_reu",
  mayoreoDeMuestra: true,
  datos: {
    categorias: [
      { id: "pestanas", pieza: "p15", nombre: "Pestañas", foto: "img/productos/p15.webp" },
      { id: "labios", pieza: "gloss", nombre: "Labios", foto: "img/productos/p20.webp" },
      { id: "ojos", pieza: "mascara", nombre: "Ojos", foto: "img/productos/p11.webp" },
      { id: "rostro", pieza: "rubor", nombre: "Rostro", foto: "img/productos/p26.webp" },
      { id: "extras", pieza: "p35", nombre: "Extras", foto: "img/productos/p35.webp" }
    ],
    productos: [
      { id: "pestanas-ojo-de-gato", nombre: "Pestañas ojo de gato", marca: "Amjy", categoria_id: "pestanas", foto: "p15", nuevo: 1, existencias: 18, ideal: "Más volumen, esquina levantada", detalle: "Pestañas de ramito con el volumen más grande de la línea.", incluye: ["Pegamento", "Sellador", "Pinzas de punta metal"], precios: [[1, 35], [2, 30], [12, 25]], pieza: "p15", alto: 50 },
      { id: "gloss-pastelito", nombre: "Gloss pastelito", marca: "Miss Betty", categoria_id: "labios", foto: "p20", nuevo: 1, existencias: 48, ideal: "Para regalar a las niñas de la casa", detalle: "Un detalle para regalar a las niñas de la casa, primas, hermanas o sobrinas.", tonos: [["Rojo", "#c4172b"], ["Lila", "#e3a5e6"], ["Rosa", "#fb9dbd"]], precios: [[1, 10], [6, 8.5], [24, 7]], pieza: "gloss", alto: 21 },
      { id: "rubor-sandia", nombre: "Rubor de sandía", marca: "Aozy", categoria_id: "rostro", foto: "p22", nuevo: 1, existencias: 24, ideal: "Para llevar a todas partes", detalle: "Rubor con pegatina para el celular. Práctico para llevarlo a todas partes.", tonos: [["Fucsia", "#fe4e70"], ["Rojo", "#fd292a"], ["Rosa", "#fe7f95"]], precios: [[1, 10], [6, 8.5], [24, 7]], pieza: "rubor", alto: 26 },
      { id: "sombras-bolsillo", nombre: "Sombras de bolsillo", marca: "", categoria_id: "ojos", foto: "p11", nuevo: 1, existencias: 14, ideal: "Todo el maquillaje en la bolsa", detalle: "Una paleta completa que cabe en la bolsa.", incluye: ["20 sombras", "2 sombras para cejas", "1 iluminador y 1 rubor", "4 tonos de labios"], precios: [[1, 35], [6, 30], [12, 26]], pieza: "p11", alto: 38 },
      { id: "pestanol-agua", nombre: "Pestañol contra el agua", marca: "Miss Betty", categoria_id: "ojos", foto: "p21", nuevo: 1, existencias: 36, ideal: "Realza la mirada", detalle: "Contra el agua. Ideal para realzar las pestañas.", precios: [[1, 10], [6, 8.5], [24, 7]], pieza: "mascara", alto: 40 },
      { id: "pestanas-naturales", nombre: "Pestañas naturales", marca: "Amjy", categoria_id: "pestanas", foto: "p13", existencias: 20, ideal: "Para todos los días", detalle: "Pestañas de ramito con efecto natural.", incluye: ["Pegamento", "Sellador", "Pinzas de punta metal"], precios: [[1, 35], [2, 30], [12, 25]], pieza: "p13", alto: 48 },
      { id: "lapiz-nude", nombre: "Delineador nude, labios y ojos", marca: "Romantic Color", categoria_id: "labios", foto: "p19", existencias: 44, ideal: "Seis tonos nude", detalle: "Tonos bellos nude que sirven para labios y también para ojos.", tonos: [["01", "#ef5858"], ["02", "#e04a50"], ["03", "#e76a7a"], ["04", "#e2807f"], ["05", "#be4647"], ["06", "#cc5b5e"]], precios: [[1, 10], [6, 8.5], [24, 7]], pieza: "lapiz", alto: 56 },
      { id: "corrector-matte", nombre: "Corrector matte", marca: "Miss Betty", categoria_id: "rostro", foto: "p26", existencias: 22, ideal: "Alta cobertura y duración", detalle: "Corrector matte de alta cobertura y duración. El tono se confirma por WhatsApp.", precios: [[1, 10], [6, 8.5], [24, 7]] },
      { id: "base-arroz", nombre: "Base con extracto de arroz", marca: "Huxia Beauty", categoria_id: "rostro", foto: "p29", existencias: 19, ideal: "Con extracto de arroz", detalle: "Base con extracto de arroz, ideal para darle iluminación al rostro. 40 ml.", precios: [[1, 10], [6, 8.5], [24, 7]], pieza: "base", alto: 40 },
      { id: "base-24h", nombre: "Base 24 horas", marca: "Huxia Beauty", categoria_id: "rostro", foto: "p28", existencias: 30, ideal: "Dura todo el día", detalle: "Alta cobertura y duración para todo el día. El tono se confirma por WhatsApp.", precios: [[1, 10], [6, 8.5], [24, 7]] },
      { id: "base-bb", nombre: "Base con protector solar", marca: "Huxia Beauty", categoria_id: "rostro", foto: "p27", existencias: 17, ideal: "Maquilla y protege del sol", detalle: "Además de maquillar, cuida la piel de los rayos solares.", precios: [[1, 10], [6, 8.5], [24, 7]] },
      { id: "pestanas-anime", nombre: "Pestañas de ramito anime", marca: "Anjieer", categoria_id: "pestanas", foto: "p12", existencias: 5, ideal: "Dos efectos en una caja", detalle: "Dos efectos en una caja, con todo lo necesario para colocarlas en casa.", incluye: ["2 efectos", "Pegamento y sellador", "Peine y pinzas"], precios: [[1, 65], [6, 56], [12, 50]], pieza: "p12", alto: 48 },
      { id: "pestanas-corazon", nombre: "Pestañas naturales, caja corazón", marca: "Amjy", categoria_id: "pestanas", foto: "p14", llena: 1, existencias: 9, ideal: "Efecto natural, caja para regalar", detalle: "Mismo diseño natural en diferente presentación.", incluye: ["Pegamento", "Sellador", "Pinzas de punta metal"], precios: [[1, 35], [2, 30], [12, 25]] },
      { id: "pestanas-anime-clasica", nombre: "Pestañas efecto anime", marca: "", categoria_id: "pestanas", foto: "p16", llena: 1, existencias: 11, ideal: "Efecto anime marcado", detalle: "Pestañas de ramito con picos marcados.", incluye: ["Pegamento", "Sellador", "Pinzas de punta metal"], precios: [[1, 30], [6, 26], [12, 22]] },
      { id: "pestanas-wispy", nombre: "Pestañas wispy", marca: "", categoria_id: "pestanas", foto: "p17", llena: 1, existencias: 3, ideal: "Efecto suave y abierto", detalle: "Pestañas de ramito wispy, con dos presentaciones para escoger.", incluye: ["Pegamento", "Sellador", "Pinzas de punta metal"], precios: [[1, 35], [2, 30], [12, 25]] },
      { id: "pestanas-fresa", nombre: "Pestañas anime, caja fresa", marca: "", categoria_id: "pestanas", foto: "p18", llena: 1, existencias: 15, ideal: "Tres cajas por Q60", detalle: "Dos presentaciones diferentes, mismo efecto.", incluye: ["Pegamento", "Sellador", "Pinzas de punta metal"], precios: [[1, 35], [3, 20]] },
      { id: "tratamiento-pestanas", nombre: "Tratamiento de pestañas y cejas", marca: "", categoria_id: "ojos", foto: "p23", existencias: 24, ideal: "Cuida pestañas y cejas", detalle: "Ideal para el cuidado de pestañas y cejas.", precios: [[1, 10], [6, 8.5], [24, 7]] },
      { id: "delineador-lagrimal", nombre: "Delineador para el lagrimal", marca: "Romantic Color", categoria_id: "ojos", foto: "p24", existencias: 21, ideal: "Un acento para la mirada", detalle: "Da un acento a la mirada. Contra el agua.", precios: [[1, 10], [6, 8.5], [24, 7]] },
      { id: "polvos-onesize", nombre: "Polvos sueltos", marca: "One/Size", categoria_id: "rostro", foto: "p31", llena: 1, existencias: 4, ideal: "Controla la grasa y sella", detalle: "Ayudan a mantener el rostro sin tanto brillo, suavizan los poros y hacen que la base dure más.", precios: [[1, 250], [6, 235]] },
      { id: "parches-granitos", nombre: "Parches para granitos", marca: "", categoria_id: "extras", foto: "p32", llena: 1, existencias: 8, ideal: "36 parches en su estuche", detalle: "Ideales para disimular los granitos del rostro.", precios: [[1, 45], [6, 39], [12, 34]] },
      { id: "fijador-got2b", nombre: "Fijador Glued", marca: "Got2b", categoria_id: "extras", foto: "p35", existencias: 12, ideal: "Lo más solicitado", detalle: "El fijador más solicitado. Disponible de nuevo.", precios: [[1, 95], [6, 88]], pieza: "p35", alto: 38 },
      { id: "pegatina-celular", nombre: "Pegatina para el celular", marca: "", categoria_id: "extras", foto: "p34", llena: 1, existencias: 0, ideal: "Graba sin trípode", detalle: "Fija el celular al espejo para grabar con las manos libres.", precios: [[1, 10], [2, 7.5], [24, 6]] }
    ],
    presentaciones: [
      { id: "chico", nombre: "Ramo chico", cupo: 5, precio: 45, tipo: "ramo" },
      { id: "mediano", nombre: "Ramo mediano", cupo: 8, precio: 75, tipo: "ramo" },
      { id: "grande", nombre: "Ramo grande", cupo: 12, precio: 110, tipo: "ramo" },
      { id: "cajita", nombre: "Cajita", cupo: 6, precio: 60, tipo: "caja" }
    ],
    colores: [
      { id: "rosa", nombre: "Rosa y fucsia", muestra: "#f0148a" },
      { id: "lila", nombre: "Lila", muestra: "#a04be0" },
      { id: "rojo", nombre: "Rojo", muestra: "#e01b32" }
    ],
    peluche: { nombre: "Osito de peluche", precio: 65 },
    videos: [
      { foto: "video2", titulo: "Ramo de corazones", idea: { base: "mediano", color: "rosa", peluche: 0, items: ["pestanas-ojo-de-gato", "sombras-bolsillo", "pestanol-agua", "rubor-sandia", "gloss-pastelito"] } },
      { foto: "video3", titulo: "Ramo lila con osito", idea: { base: "mediano", color: "lila", peluche: 1, items: ["pestanol-agua", "base-arroz", "gloss-pastelito", "lapiz-nude"] } },
      { foto: "video1", titulo: "Ramo con listón rojo", idea: { base: "grande", color: "rojo", peluche: 0, items: ["pestanas-naturales", "pestanas-ojo-de-gato", "pestanol-agua", "lapiz-nude", "rubor-sandia", "gloss-pastelito", "base-arroz"] } },
      { foto: "video4", titulo: "Ramo con peluche", idea: { base: "grande", color: "rosa", peluche: 1, items: ["pestanas-anime", "pestanol-agua", "lapiz-nude", "gloss-pastelito", "base-arroz"] } }
    ]
  }
};
