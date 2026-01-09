export function filtrarSesiones(lista, texto) {
    const termino = texto.toLowerCase();
    
    return lista.filter(sesion => 
        sesion.nombre.toLowerCase().includes(termino)
    );
}