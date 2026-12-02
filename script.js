// Atajo: $('id') es lo mismo que document.getElementById('id')
const $ = id => document.getElementById(id);

let carrito = []; // lista de libros: { titulo, precio, cantidad }

// --- NAVEGACIÓN: muestra Inicio o Catálogo ---
function mostrarVista(vista) {
    $('seccion-inicio').className = vista === 'inicio' ? 'vista-activa' : 'vista-oculta';
    $('seccion-catalogo').className = vista === 'catalogo' ? 'vista-activa' : 'vista-oculta';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- MENÚ INTELIGENTE: se oculta al bajar y aparece al subir ---
let ultimoScroll = 0;
window.addEventListener('scroll', () => {
    const scrollActual = window.scrollY;
    $('encabezado-principal').classList.toggle('oculto', scrollActual > ultimoScroll);
    ultimoScroll = scrollActual;
});

// --- ABRIR / CERRAR (true = abrir, false = cerrar) ---
function verCarrito(abrir) { $('carrito-lateral').classList.toggle('activo', abrir); }
function verTicket(abrir) { $('ticket').classList.toggle('mostrar', abrir); }

// --- NOTIFICACIÓN: tipo = 'exito' (verde) o 'error' (rojo), dura 3 segundos ---
function aviso(texto, tipo) {
    const caja = $('mensaje');
    caja.innerText = texto;
    caja.className = `toast-mensaje ${tipo} mostrar`;
    setTimeout(() => caja.classList.remove('mostrar'), 3000);
}

// --- AGREGAR AL CARRITO ---
function agregar(boton, titulo, precio) {
    const input = boton.previousElementSibling; // el campo de cantidad junto al botón
    const cantidad = parseInt(input.value);
    input.value = 1;

    if (isNaN(cantidad) || cantidad <= 0) {
        aviso('⚠️ Debes agregar al menos 1 producto.', 'error');
        return;
    }

    const existente = carrito.find(item => item.titulo === titulo);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ titulo, precio, cantidad });
    }

    actualizarCarrito();
    aviso(`✔️ ¡Agregaste ${cantidad}x ${titulo}!`, 'exito');
}

// --- DIBUJAR EL CARRITO ---
function actualizarCarrito() {
    let html = '';
    let total = 0;
    let piezas = 0;

    carrito.forEach((item, i) => {
        total += item.precio * item.cantidad;
        piezas += item.cantidad;
        html += `
            <div class="item-carrito">
                <div><strong>${item.titulo}</strong><br>${item.cantidad} x $${item.precio.toFixed(2)} MXN</div>
                <button onclick="eliminarItem(${i})">X</button>
            </div>`;
    });

    $('items-carrito').innerHTML = html;
    $('total-carrito').innerText = `$ ${total.toFixed(2)}`;
    $('contador-carrito').innerText = piezas;

    const vacio = carrito.length === 0;
    $('carrito-vacio').hidden = !vacio;     // mensaje "No hay productos"
    $('btn-comprar-final').hidden = vacio;  // botón de pago
    $('contador-carrito').hidden = vacio;   // globito con el número
}

function eliminarItem(i) {
    carrito.splice(i, 1);
    actualizarCarrito();
}

// --- PAGAR Y MOSTRAR TICKET ---
function pagar() {
    let texto = '';
    let total = 0;

    carrito.forEach(item => {
        texto += `<p>${item.titulo}<br>Cantidad: ${item.cantidad}<br>Precio: $${item.precio}</p>`;
        total += item.precio * item.cantidad;
    });

    $('ticket-detalle').innerHTML = texto;
    $('ticket-total').innerText = `Total: $${total} MXN`;

    carrito = [];
    actualizarCarrito();
    verCarrito(false);
    verTicket(true);
}