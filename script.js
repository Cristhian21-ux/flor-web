let carrito = [];
let total = 0;

// 🔹 Agregar al carrito
function agregarAlCarrito(nombre, precio, inputId) {
  let cantidad = 1;
  if (inputId) {
    cantidad = parseInt(document.getElementById(inputId).value);
  }

  let producto = carrito.find(item => item.nombre === nombre);
  if (producto) {
    producto.cantidad += cantidad;
  } else {
    carrito.push({ nombre, precio, cantidad });
  }

  total += precio * cantidad;
  actualizarCarrito();
}

// 🔹 Actualizar carrito
function actualizarCarrito() {
  let lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";
  
  carrito.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `
      <h4>${item.nombre}</h4>
      <div class="cantidad">
        <button onclick="cambiarCantidad(${index}, -1)">-</button>
        <span>${item.cantidad}</span>
        <button onclick="cambiarCantidad(${index}, 1)">+</button>
      </div>
      <strong>S/ ${item.precio * item.cantidad}</strong>
    `;

    lista.appendChild(div);
  });

  document.getElementById("total").textContent = total;
}

// 🔹 Cambiar cantidad
function cambiarCantidad(index, cambio) {
  let item = carrito[index];
  if (item.cantidad + cambio <= 0) {
    total -= item.precio * item.cantidad;
    carrito.splice(index, 1);
  } else {
    item.cantidad += cambio;
    total += item.precio * cambio;
  }
  actualizarCarrito();
}

// 🔹 Modal de pago
function pagar() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  document.getElementById("modal").style.display = "flex";
}

function confirmarPago(metodo) {
  alert(`✅ Pago exitoso con ${metodo}. ¡Gracias por tu compra!`);
  carrito = [];
  total = 0;
  actualizarCarrito();
  cerrarModal();
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}
