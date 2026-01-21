export async function obtenerRepresentacion() {
    try {

        const response = await fetch("https://localhost:44372/v1/Representacion/get-representaciones", {

        });

        if (!response.ok) throw new Error("Error al cargar estados");

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener representaciones:", error);
        return [];
    }
}
