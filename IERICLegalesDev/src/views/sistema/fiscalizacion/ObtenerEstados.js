export async function obtenerEstadosLegajo() {
    try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No se encontró token de autenticación");

        const response = await fetch("https://localhost:44372/v1/legajos/GetEstados", {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        if (!response.ok) throw new Error("Error al cargar estados");

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching estados:", error);
        return [];
    }
}
