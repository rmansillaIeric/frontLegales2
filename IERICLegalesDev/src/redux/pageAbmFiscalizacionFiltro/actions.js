export const ACEPTAR = "[pageAbmFiscalizacionFiltro] ACEPTAR";
export const CANCELAR = "[pageAbmFiscalizacionFiltro] CANCELAR";
export const LIMPIAR = "[pageAbmFiscalizacionFiltro] LIMPIAR";

export const aceptar = (item) => ({
	type: ACEPTAR,
	item: item,
});

export const cancelar = () => ({
	type: CANCELAR,
});

export const limpiar = () => ({
	type: LIMPIAR,
	timestamp: Date.now()
});