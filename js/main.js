import { obtenerSesiones } from './api.js';
import { filtrarSesiones } from './sesiones.js';
import * as Carrito from './carrito.js';
import { UI } from './ui.js';

async function inicializar() {
    const sesionesOriginales = await obtenerSesiones();
    const buscador = document.getElementById('buscador');
    const btnVaciar = document.getElementById('btn-vaciar');
    const btnTema = document.getElementById('btn-tema');
    const iconoTema = document.getElementById('icono-tema');

    const actualizarCarritoUI = () => {
        if (btnVaciar) {
            btnVaciar.style.display = Carrito.carrito.length > 0 ? 'block' : 'none';
        }
        UI.renderizarCarrito(
            Carrito.carrito,
            Carrito.calcularTotal(),
            (idx, delta) => { 
                Carrito.cambiarCantidad(idx, delta); 
                actualizarCarritoUI(); 
            },
            (idx) => { 
                Carrito.eliminarDelCarrito(idx); 
                actualizarCarritoUI(); 
            }
        );
    };

    const mostrarSesionesUI = (lista) => {
        UI.renderizarSesiones(lista, (sesion) => {
            Carrito.agregarAlCarrito(sesion);
            actualizarCarritoUI();
            UI.mostrarAviso(sesion.nombre);
        });
    };

    if (localStorage.getItem('tema') === 'light') {
        document.body.classList.add('light');
        if (iconoTema) iconoTema.textContent = '🌙';
    } else {
        if (iconoTema) iconoTema.textContent = '☀️';
    }

    if (btnTema) {
        btnTema.onclick = () => {
            document.body.classList.toggle('light');
            const esClaro = document.body.classList.contains('light');
            localStorage.setItem('tema', esClaro ? 'light' : 'dark');
            if (iconoTema) iconoTema.textContent = esClaro ? '🌙' : '☀️';
        };
    }

    if (buscador) {
        buscador.addEventListener('input', (e) => {
            const filtradas = filtrarSesiones(sesionesOriginales, e.target.value);
            mostrarSesionesUI(filtradas);
        });
    }

    document.getElementById('btn-ver-sesiones').onclick = () => UI.mostrarSeccion('sesiones');
    document.getElementById('btn-ver-carrito').onclick = () => UI.mostrarSeccion('carrito');

    if (btnVaciar) {
        btnVaciar.onclick = () => {
            if (Carrito.carrito.length > 0) {
                if (confirm("¿Estás seguro de que quieres vaciar tu carrito espiritual?")) {
                    Carrito.vaciarCarrito();
                    actualizarCarritoUI();
                }
            }
        };
    }

    mostrarSesionesUI(sesionesOriginales);
    actualizarCarritoUI();
}

document.addEventListener('DOMContentLoaded', inicializar);