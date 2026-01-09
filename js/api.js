export async function obtenerSesiones() {
    try {
        const respuesta = await fetch('./data/sesiones.json'); 
        if (!respuesta.ok) throw new Error("No se pudo encontrar el JSON");
        const datos = await respuesta.json();
        console.log("Datos cargados:", datos);
        return datos;
    } catch (error) {
        console.error("Error en fetch:", error);
        return [];
    }
}