import { store } from "../../../../redux/store";
import { hideWarning, showWarning } from "../../../../redux/ui/actions";

const limpiarFechas = (valor) => valor?.toString().trim() || "";

// Validar filtro de fechas
export const validarFiltroFecha = (filtro) => {
    const desde = limpiarFechas(filtro.FechaDesde);
    const hasta = limpiarFechas(filtro.FechaHasta);

    if (filtro.fechaId === '0') {
        store.dispatch(showWarning(
            "",
            "Debe seleccionar un tipo de fecha",
            "fondoAmarillo",
            4500,
            {
                label: "Cerrar",
                callback:() => store.dispatch(hideWarning())                
            }

        ));
        return false;
    }

    if (!desde || !hasta) {
        store.dispatch(showWarning(
            "",
            "Debe completar ambas fechas Desde y Hasta",
            "fondoAmarillo",
            3500
        ));
        return false;
    }

    const fechaDesde = new Date(desde);
    const fechaHasta = new Date(hasta);
    const diferenciaDias = (fechaHasta - fechaDesde) / (1000 * 60 * 60 * 24);
    const hoy = new Date().toISOString().split('T')[0];

    if (fechaDesde > fechaHasta) {
        store.dispatch(showWarning(
            "",
            "La fecha Desde no debe ser mayor a la fecha Hasta",
            "fondoAmarillo",
            3500
        ));
        return false;
    }

    if (hasta > hoy) {
        store.dispatch(showWarning(
            "",
            "La fecha Hasta no debe ser mayor a la fecha Actual",
            "fondoAmarillo",
            3500
        ));
        return false;
    }

    if (desde > hoy) {
        store.dispatch(showWarning(
            "",
            "La fecha Desde no debe ser mayor a la fecha Actual",
            "fondoAmarillo",
            3500
        ));
        return false;
    }

    if (diferenciaDias > 90) {
        store.dispatch(showWarning(
            "",
            "El rango de fechas no puede superar los 90 días",
            "fondoAmarillo",
            3500
        ));
        return false;
    }

    return true;
};
