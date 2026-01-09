export const UI = {
    renderizarSesiones(lista, callbackAgregar) {
        const contenedor = document.getElementById('contenedor-sesiones');
        if (!contenedor) return;

        contenedor.innerHTML = '';
        
        lista.forEach(sesion => {
            const div = document.createElement('div');
            div.className = 'tarjeta-sesion';
            div.innerHTML = `
                <h3>${sesion.nombre}</h3>
                <p>${sesion.descripcion || ''}</p>
                <p><strong>${sesion.precio}€</strong></p>
                <button class="btn-agregar">Añadir al Carrito</button>
            `;
            
            div.querySelector('.btn-agregar').onclick = () => callbackAgregar(sesion);
            contenedor.appendChild(div);
        });
    },

    renderizarCarrito(lista, total, callbackCambiar, callbackEliminar) {
        const contenedor = document.getElementById('contenedor-carrito');
        if (!contenedor) return;

        contenedor.innerHTML = '';

        if (lista.length === 0) {
            contenedor.innerHTML = '<p style="text-align:center">El carrito está vacío.</p>';
            return;
        }

        const encabezado = document.createElement('div');
        encabezado.className = 'carrito-header';
        encabezado.innerHTML = `
            <div class="col-nombre">Nombre</div>
            <div class="col-cantidad">Cantidad</div>
            <div class="col-subtotal">Subtotal</div>
            <div class="col-espacio"></div>
        `;
        contenedor.appendChild(encabezado);

        lista.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'carrito-item';
            div.innerHTML = `
                <div>
                    <h4>${item.nombre}</h4>
                    <small>${item.precio}€ x unidad</small>
                </div>
                <div class="controles-cantidad">
                    <button class="btn-qty" data-action="restar">-</button>
                    <span>${item.cantidad}</span>
                    <button class="btn-qty" data-action="sumar">+</button>
                </div>
                <div class="carrito-item-subtotal">
                    ${(item.precio * item.cantidad).toFixed(2)}€
                </div>
                <button class="btn-eliminar">×</button>
            `;

            div.querySelector('[data-action="sumar"]').onclick = () => callbackCambiar(index, 1);
            div.querySelector('[data-action="restar"]').onclick = () => callbackCambiar(index, -1);
            div.querySelector('.btn-eliminar').onclick = () => callbackEliminar(index);

            contenedor.appendChild(div);
        });

        const totalDiv = document.createElement('div');
        totalDiv.className = 'total-seccion';
        totalDiv.innerHTML = `Total: ${total.toFixed(2)}€`;
        contenedor.appendChild(totalDiv);
    },

    mostrarSeccion(seccion) {
        const sSesiones = document.getElementById('seccion-sesiones');
        const sCarrito = document.getElementById('seccion-carrito');
        
        if (!sSesiones || !sCarrito) return;

        sSesiones.style.display = seccion === 'sesiones' ? 'block' : 'none';
        sCarrito.style.display = seccion === 'carrito' ? 'block' : 'none';
    },

    mostrarAviso(nombreSesion) {
        let contenedor = document.getElementById('contenedor-notificaciones');
        
        if (!contenedor) {
            contenedor = document.createElement('div');
            contenedor.id = 'contenedor-notificaciones';
            document.body.appendChild(contenedor);
        }

        const aviso = document.createElement('div');
        aviso.className = 'notificacion';
        aviso.innerHTML = `<span>${nombreSesion} añadido</span> ✨`;

        contenedor.appendChild(aviso);

        setTimeout(() => {
            aviso.classList.add('fade-out');
            setTimeout(() => {
                aviso.remove();
                if (contenedor.childNodes.length === 0) {
                    contenedor.remove();
                }
            }, 500);
        }, 1500);
    }
};