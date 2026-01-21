
export const LegajoDatos = async (item) => {
  try {

    //const API_URL = import.meta.env.VITE_API_URL;

    // Solicitar Actas
    let actasDatos = item.actas;
    if (!actasDatos || !Array.isArray(actasDatos)) {
      const response = await fetch(`https://localhost:44372/v1/Acta/PorLegajo/${item.id}`, {
      });

      if (response.status === 404) {
        actasDatos = [];
      } else if (response.ok) {
        actasDatos = await response.json();
      } else {
        throw new Error("No se pudieron traer las actas");
      }
    }

    // Solicitar Artículos
    let articulosDatos = item.articulo ?? [];
    try {
      const responseArticulos = await fetch(`https://localhost:44372/v1/LegajoArticulo/ById/${item.id}`, {
      });

      if (responseArticulos.ok) {
        articulosDatos = await responseArticulos.json();
        console.log("Datos artículo:", articulosDatos);
      } else if (responseArticulos.status === 404) {
        articulosDatos = [];
      } else {
        console.warn("No se pudieron traer los artículos. Status:", responseArticulos.status);
      }
    } catch (err) {
      console.warn("Error al traer artículos:", err);
    }

    const legajoConDatos = {
      ...item,
      nroActa: actasDatos?.[0]?.nroActa ?? null,
      articulo: articulosDatos,
      actas: actasDatos,
      legajoArticulos: articulosDatos,
      //historialEstados: historialDatos,
      //historialGiros: girosDatos,
      fechaEstado: item.fechaEstado,
      fechaGirado: item.fechaGirado,
    };

    return legajoConDatos;

  } catch (error) {
    console.error('Error al obtener datos del legajo:', error);
    return item; 
  }
};
