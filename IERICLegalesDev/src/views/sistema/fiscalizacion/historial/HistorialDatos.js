export const HistorialDatos = async (item, token) => {
  try {

    const token = localStorage.getItem("token");
    if(!token){
      console.error("no tenemos token en localstorage");
      return item;
    } 

    let historialDatos = item.historialEstados;
    if (!historialDatos || !Array.isArray(historialDatos)) {
      const responseHistorial = await fetch(
        `https://localhost:44372/v1/legajos/HistorialEstadosPorId?legajoId=${item.id}`,
         {   headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
    } }
      );

      if (responseHistorial.status === 404) {
        historialDatos = [];
      } else if (responseHistorial.ok) {
        historialDatos = await responseHistorial.json();
      } else {
        const txt = await responseHistorial.text();        
        throw new Error("No se pudo traer el historial de estados");

        //console.error("Error HTTP estados:", responseHistorial.status, txt);
      }
    }

    let girosDatos = item.historialGiros;
    if (!girosDatos || !Array.isArray(girosDatos)) {
      const responseGiros = await fetch(
        `https://localhost:44372/v1/legajos/HistorialGirosPorId?legajoId=${item.id}`,
        {   headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
    } }
      );

      if (responseGiros.status === 404) {
        girosDatos = [];
      } else if (responseGiros.ok) {
        girosDatos = await responseGiros.json();
      } else {
        const txt = await responseGiros.text();
        console.error("Error HTTP giros:", responseGiros.status, txt);
        throw new Error("No se pudo traer el historial de giros");
      }
    }

    return {
      ...item,
      historialEstados: historialDatos,
      historialGiros: girosDatos
    };

  } catch (error) {
    console.error("Error al obtener datos del legajo:", error);
    return item;
  }
};
