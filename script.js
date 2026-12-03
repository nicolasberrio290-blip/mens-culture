const productos = [
  {id:1,nombre:"Sauvage",cat:"perfumes",detalle:"Fragancia aromática · 100 ml",precio:420000,img:"sauvage.jpg",fit:"contain",
   desc:"Perfume masculino de carácter fresco y amaderado, pensado para quien busca una presencia segura y elegante.",
   carac:{Tipo:"Perfume para hombre",Contenido:"100 ml",Familia:"Aromática amaderada",Intensidad:"Media-alta"},uso:"Uso diario y salidas nocturnas. Clima templado."},
  {id:2,nombre:"Versace Eros",cat:"perfumes",detalle:"Eau de toilette · 100 ml",precio:347000,img:"eros.jpg",fit:"contain",
   desc:"Fragancia fresca y seductora con un toque dulce, de estela marcada y gran duración.",
   carac:{Tipo:"Eau de toilette",Contenido:"100 ml",Familia:"Fresca dulce",Intensidad:"Alta"},uso:"Fiestas, citas y eventos. Ideal para la noche."},
  {id:3,nombre:"D'Orsay Inspire",cat:"perfumes",detalle:"Perfume masculino · 90 ml",precio:125000,img:"dorsay.jpg",fit:"contain",
   desc:"Perfume de frasco azul degradado, con un aroma fresco y moderno a un precio accesible.",
   carac:{Tipo:"Perfume para hombre",Contenido:"90 ml",Familia:"Fresca aromática",Intensidad:"Media"},uso:"Oficina y uso diario."},
  {id:4,nombre:"Arturo Calle Blue",cat:"perfumes",detalle:"Perfume para hombre · 100 ml",precio:149000,img:"arturo.jpg",fit:"contain",
   desc:"Fragancia ligera de frasco azul y dorado, con un perfil fresco y limpio para todos los días.",
   carac:{Tipo:"Perfume para hombre",Contenido:"100 ml",Familia:"Fresca acuática",Intensidad:"Media"},uso:"Clima cálido, oficina y planes casuales."},
  {id:5,nombre:"King of Seduction Absolute",cat:"perfumes",detalle:"Eau de toilette · 100 ml",precio:141000,img:"king.jpg",fit:"contain",
   desc:"Perfume de frasco azul con tapa dorada, de aroma intenso y envolvente.",
   carac:{Tipo:"Eau de toilette",Contenido:"100 ml",Familia:"Oriental amaderada",Intensidad:"Alta"},uso:"Noche, eventos y ocasiones especiales."},
  {id:6,nombre:"Reloj Minimal Malla",cat:"relojes",detalle:"Esfera negra · correa de malla",precio:90000,img:"qq.jpg",fit:"cover",
   desc:"Reloj de diseño minimalista con esfera negra y correa de malla metálica, sobrio y fácil de combinar.",
   carac:{Tipo:"Análogo",Correa:"Malla de acero",Esfera:"Negra",Estilo:"Minimalista"},uso:"Oficina, reuniones y uso diario."},
  {id:7,nombre:"Reloj Dorado Clásico",cat:"relojes",detalle:"Acero dorado · calendario",precio:259000,img:"dorado.jpg",fit:"cover",
   desc:"Reloj dorado de estilo clásico con bisel estriado y calendario, para quien quiere un detalle de lujo.",
   carac:{Tipo:"Análogo con fecha",Material:"Acero dorado",Esfera:"Champagne",Estilo:"Clásico elegante"},uso:"Eventos formales y regalos."},
  {id:8,nombre:"Cronógrafo Azul",cat:"relojes",detalle:"Acero · esfera azul",precio:289000,img:"cronografo.jpg",fit:"cover",
   desc:"Reloj con esfera azul y subesferas tipo cronógrafo, de acabado en acero plateado y presencia marcada.",
   carac:{Tipo:"Análogo cronógrafo",Material:"Acero plateado",Esfera:"Azul",Estilo:"Deportivo elegante"},uso:"Uso diario y salidas."},
  {id:9,nombre:"Reloj Digital Sport",cat:"relojes",detalle:"Doble pantalla · resistente",precio:119000,img:"digital.jpg",fit:"contain",
   desc:"Reloj deportivo de caja robusta con pantalla analógica y digital, pensado para la actividad física.",
   carac:{Tipo:"Analógico-digital",Material:"Resina",Estilo:"Deportivo",Extras:"Luz, alarma y cronómetro"},uso:"Gimnasio, senderismo y aventura."},
  {id:10,nombre:"Pulsera Ónix Dorado",cat:"pulseras",detalle:"Cuentas negras · detalles dorados",precio:59000,img:"oxiniv.jpg",fit:"contain",
   desc:"Pulsera elástica de cuentas negras con detalles dorados. Un accesorio sencillo que combina con todo.",
   carac:{Tipo:"Pulsera de cuentas",Material:"Piedra y metal",Ajuste:"Elástico",Estilo:"Casual elegante"},uso:"Uso diario y como regalo."},
  {id:11,nombre:"Pulsera Cuero Trenzado",cat:"pulseras",detalle:"Cuero · cierre magnético",precio:69000,img:"cuero.jpg",fit:"contain",
   desc:"Pulsera de cuero trenzado negro con placa y cierre magnético fácil de poner.",
   carac:{Tipo:"Pulsera de cuero",Material:"Cuero y acero",Cierre:"Magnético",Estilo:"Moderno"},uso:"Outfit casual o formal."},
  {id:12,nombre:"Set Pulseras León",cat:"pulseras",detalle:"Piedras azules · set de 3",precio:85000,img:"leones.jpg",fit:"cover",
   desc:"Set de tres pulseras de piedras azules y lava con detalles en forma de león, para un look con personalidad.",
   carac:{Tipo:"Set de 3 pulseras",Material:"Piedra natural",Ajuste:"Elástico",Estilo:"Casual"},uso:"Salidas y uso diario."}
];

let carrito = JSON.parse(localStorage.getItem("mc_carrito")) || [];
let categoria = "todos";
let texto = "";

const $ = id => document.getElementById(id);
const moneda = n => "$" + n.toLocaleString("es-CO");

function mostrarCatalogo(){
  const lista = productos.filter(p =>
    (categoria === "todos" || p.cat === categoria) &&
    p.nombre.toLowerCase().includes(texto));
  $("catalogo").innerHTML = lista.length ? lista.map(p => `
    <article class="tarjeta">
      <div class="visual" onclick="verDetalle(${p.id})">
        <img src="img/${p.img}" alt="${p.nombre}" class="${p.fit}" loading="lazy">
        <span class="tag">${p.cat}</span>
      </div>
      <div class="info">
        <h4>${p.nombre}</h4>
        <small>${p.detalle}</small>
        <span class="precio">${moneda(p.precio)}</span>
        <div class="acciones">
          <button class="btn-ver" onclick="verDetalle(${p.id})">Ver detalles</button>
          <button class="btn-add" onclick="agregar(${p.id})">Agregar</button>
        </div>
      </div>
    </article>`).join("") : "<p class='vacio'>No se encontraron productos.</p>";
}

let actual = null;
function cambiarTab(t){
  document.querySelectorAll(".pestana").forEach(b => b.classList.toggle("activa", b.dataset.tab === t));
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("activo", p.id === "tab-" + t));
}
function verDetalle(id){
  const p = productos.find(x => x.id === id); actual = p;
  $("m-img").src = "img/" + p.img; $("m-img").alt = p.nombre;
  $("m-tag").textContent = p.cat; $("m-nombre").textContent = p.nombre;
  $("m-precio").textContent = moneda(p.precio);
  $("tab-desc").innerHTML = "<p>" + p.desc + "</p>";
  $("tab-carac").innerHTML = "<ul>" + Object.entries(p.carac).map(([k,v]) => `<li><b>${k}:</b> ${v}</li>`).join("") + "</ul>";
  $("tab-uso").innerHTML = "<p>" + p.uso + "</p>";
  cambiarTab("desc");
  $("modal").classList.add("abierto");
  document.body.classList.add("bloqueo");
}
function cerrarModal(){ $("modal").classList.remove("abierto"); document.body.classList.remove("bloqueo"); }

function avisar(msg){
  const a = $("aviso"); a.textContent = msg; a.classList.add("ver");
  setTimeout(() => a.classList.remove("ver"), 1800);
}

function abrir(v){ $("carrito").classList.toggle("abierto", v); $("fondo").classList.toggle("activo", v); document.body.classList.toggle("bloqueo", v); }

function agregar(id){
  const item = carrito.find(i => i.id === id);
  item ? item.cantidad++ : carrito.push({id, cantidad:1});
  actualizar();
  avisar("Producto agregado al carrito");
}

function cambiar(id, delta){
  const item = carrito.find(i => i.id === id);
  item.cantidad += delta;
  if(item.cantidad <= 0) carrito = carrito.filter(i => i.id !== id);
  actualizar();
}

function actualizar(){
  localStorage.setItem("mc_carrito", JSON.stringify(carrito));
  let total = 0, unidades = 0;
  $("lista").innerHTML = carrito.map(i => {
    const p = productos.find(x => x.id === i.id);
    total += p.precio * i.cantidad; unidades += i.cantidad;
    return `<li><span>${p.nombre}<br><small>${moneda(p.precio)}</small></span>
      <span class="cant"><button onclick="cambiar(${p.id},-1)">−</button> ${i.cantidad}
      <button onclick="cambiar(${p.id},1)">+</button></span></li>`;
  }).join("") || "<p class='vacio'>Tu carrito está vacío.</p>";
  $("total").textContent = moneda(total);
  $("contador").textContent = unidades;
}

$("buscador").addEventListener("input", e => { texto = e.target.value.toLowerCase(); mostrarCatalogo(); });
document.querySelectorAll(".filtro").forEach(b => b.addEventListener("click", () => {
  document.querySelector(".filtro.activo").classList.remove("activo");
  b.classList.add("activo"); categoria = b.dataset.cat; mostrarCatalogo();
}));
$("btnCarrito").addEventListener("click", () => abrir(true));
$("cerrar").addEventListener("click", () => abrir(false));
$("fondo").addEventListener("click", () => abrir(false));
$("vaciar").addEventListener("click", () => { carrito = []; actualizar(); });
$("comprar").addEventListener("click", () => {
  if(!carrito.length) return alert("Agrega productos primero.");
  alert("¡Gracias por tu compra en MEN'S CULTURE!");
  carrito = []; actualizar(); abrir(false);
});

document.querySelectorAll(".pestana").forEach(b => b.addEventListener("click", () => cambiarTab(b.dataset.tab)));
$("m-cerrar").addEventListener("click", cerrarModal);
$("modal").addEventListener("click", e => { if(e.target.id === "modal") cerrarModal(); });
$("m-agregar").addEventListener("click", () => { agregar(actual.id); cerrarModal(); });
const menu = document.querySelector("nav");
$("btnMenu").addEventListener("click", () => {
  const ab = menu.classList.toggle("abierto");
  $("btnMenu").setAttribute("aria-expanded", ab);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("abierto")));
document.addEventListener("keydown", e => { if(e.key === "Escape") cerrarModal(); });

mostrarCatalogo();
actualizar();
