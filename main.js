// ============================================
//  MI TIENDA ONLINE — js/main.js
//  Proyecto Semana 4 · Dr. Lino Quispe
// ============================================

// --- Estado del carrito ---
let carrito = [];

// --- Referencias al DOM ---
const carritoBtn   = document.getElementById('carritoBtn');
const carritoCount = document.getElementById('carritoCount');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalBody    = document.getElementById('modalBody');
const modalFooter  = document.getElementById('modalFooter');
const totalPrecio  = document.getElementById('totalPrecio');
const toast        = document.getElementById('toast');

// --- Agregar producto al carrito ---
document.querySelectorAll('.btn-comprar').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card    = btn.closest('.producto');
    const nombre  = card.dataset.nombre;
    const precio  = parseInt(card.dataset.precio);

    // Buscar si ya existe en el carrito
    const existente = carrito.find(item => item.nombre === nombre);
    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({ nombre, precio, cantidad: 1 });
    }

    actualizarContador();
    mostrarToast(`✔ ${nombre} agregado al carrito`);
    console.log('Carrito actualizado:', carrito);
  });
});

// --- Abrir / cerrar modal ---
carritoBtn.addEventListener('click', abrirModal);
modalClose.addEventListener('click', cerrarModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) cerrarModal();
});

function abrirModal() {
  renderizarCarrito();
  modalOverlay.classList.add('active');
}

function cerrarModal() {
  modalOverlay.classList.remove('active');
}

// --- Renderizar carrito en el modal ---
function renderizarCarrito() {
  if (carrito.length === 0) {
    modalBody.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío. 🛒</p>';
    modalFooter.style.display = 'none';
    return;
  }

  const itemsHTML = carrito.map((item, index) => `
    <div class="carrito-item">
      <div>
        <div class="carrito-item-nombre">${item.nombre}</div>
        <div style="font-size:0.8rem; color:#888;">Cantidad: ${item.cantidad}</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.8rem;">
        <span class="carrito-item-precio">$${item.precio * item.cantidad}</span>
        <button class="carrito-item-remove" data-index="${index}" title="Eliminar">✕</button>
      </div>
    </div>
  `).join('');

  modalBody.innerHTML = itemsHTML;
  modalFooter.style.display = 'flex';
  totalPrecio.textContent = '$' + calcularTotal();

  // Eventos para eliminar ítems
  modalBody.querySelectorAll('.carrito-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      carrito.splice(idx, 1);
      actualizarContador();
      renderizarCarrito();
    });
  });
}

// --- Calcular total ---
function calcularTotal() {
  return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

// --- Actualizar contador del header ---
function actualizarContador() {
  const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  carritoCount.textContent = total;
}

// --- Toast notification ---
let toastTimer;
function mostrarToast(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// --- Botón checkout ---
document.querySelector('.btn-checkout')?.addEventListener('click', () => {
  alert(`✅ ¡Gracias por tu compra!\nTotal: $${calcularTotal()}\n\nSimulación completada 🎉`);
  carrito = [];
  actualizarContador();
  cerrarModal();
});

// --- Log inicial ---
console.log('🛒 Mi Tienda Online cargada correctamente.');
console.log('📦 Proyecto Semana 4 — Dr. Lino Martin Quispe Tincopa');
