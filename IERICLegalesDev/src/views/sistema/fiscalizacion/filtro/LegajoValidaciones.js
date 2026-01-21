import { store } from "../../../../redux/store";
import { showWarning } from "../../../../redux/ui/actions";

const limpiarNumeros = (valor) => valor.replace(/\D/g, '');

// Validar CUIT
export const validarCUIT = (cuit) => {
    if (cuit) {
        if (!/^\d{11}$/.test(cuit)) {
            store.dispatch(showWarning(
                "",
                "El CUIT debe tener 11 caracteres",
                "fondoAmarillo",
                3500
            ));
            return false;
        }
        const limpio = limpiarNumeros(cuit);
        if (limpio.length !== 11) {
            store.dispatch(showWarning(
                "",
                "El CUIT ingresado no es válido",
                "fondoAmarillo",
                3500
            ));
            return false;
        }
    }
    return true;
};

// Validar IERIC
export const validarIERIC = (ieric) => {
    if (ieric) {
        const limpio = limpiarNumeros(ieric);
        if (limpio.length === 0) {
            store.dispatch(showWarning(
                "",
                "El IERIC ingresado no es válido",
                "fondoAmarillo",
                3500
            ));
            return false;
        }
    }
    return true;
};

// Validar Acta
export const validarActa = (acta) => {
    if (acta) {
        const limpio = limpiarNumeros(acta);
        if (limpio.length === 0) {
            store.dispatch(showWarning(
                "",
                "El número de acta ingresado no es válido",
                "fondoAmarillo",
                3500
            ));
            return false;
        }
    }
    return true;
};

export const validarFiltro = (filtros) => {
    const filtro = Object.values(filtros).some(
        v => v !== null && v !== undefined && v !== "" && v !== false
    );

    if (!filtro) {
        store.dispatch(showWarning(
            "",
            "Seleccione una opción para filtrar",
            "fondoAmarillo",
            3500
        ));
        return false;
    }

    return true;
};

