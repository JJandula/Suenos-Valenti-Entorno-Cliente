export let carrito = JSON.parse(localStorage.getItem('carritoValenti')) || [];

export function agregarAlCarrito(sesion) {
    const itemExistente = carrito.find(item => item.id === sesion.id);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ ...sesion, cantidad: 1 });
    }
    guardarYActualizar();
}

export function cambiarCantidad(index, delta) {
    if (carrito[index]) {
        carrito[index].cantidad += delta;
        if (carrito[index].cantidad <= 0) {
            carrito.splice(index, 1);
        }
        guardarYActualizar();
    }
}

export function eliminarDelCarrito(index) {
    if (carrito[index]) {
        carrito.splice(index, 1);
        guardarYActualizar();
    }
}

export function vaciarCarrito() {
    carrito = [];
    localStorage.removeItem('carritoValenti');
}

export function calcularTotal() {
    return carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
}

function guardarYActualizar() {
    localStorage.setItem('carritoValenti', JSON.stringify(carrito));
}