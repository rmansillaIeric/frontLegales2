import { GET_INICIAL, successInicial, noSuccessInicial } from "./actions";

import { getAll as popupGetAll, GET_ALL_SUCCESS as POPUP_GET_ALL_SUCCESS, GET_ALL_ERROR as POPUP_GET_ALL_ERROR } from "../popup/actions";
import { getAll as usuariosGetAll, GET_ALL_SUCCESS as USUARIOS_GET_ALL_SUCCESS, GET_ALL_ERROR as USUARIOS_GET_ALL_ERROR } from "../usuarios/actions";

import { getAll as cemapsGetAll, GET_ALL_SUCCESS as CEMAPS_GET_ALL_SUCCESS, GET_ALL_ERROR as CEMAPS_GET_ALL_ERROR } from "../cemaps/actions";
import { getAll as motivosGetAll, GET_ALL_SUCCESS as MOTIVOS_GET_ALL_SUCCESS, GET_ALL_ERROR as MOTIVOS_GET_ALL_ERROR } from "../motivos/actions";
import { getAll as planesGetAll, GET_ALL_SUCCESS as PLANES_GET_ALL_SUCCESS, GET_ALL_ERROR as PLANES_GET_ALL_ERROR } from "../planes/actions";

export const getInicial =
	({ dispatch }) =>
	(next) =>
	(action) => {
		next(action);
		if (action.type === GET_INICIAL) {
			//dispatch(popupGetAll());
			//dispatch(usuariosGetAll());
			dispatch(cemapsGetAll());
			dispatch(motivosGetAll());
			dispatch(planesGetAll());
		}
	};

export const processGet =
	({ dispatch }) =>
	(next) =>
	(action) => {
		next(action);
		if (action.type == POPUP_GET_ALL_SUCCESS || action.type == USUARIOS_GET_ALL_SUCCESS || action.type == CEMAPS_GET_ALL_SUCCESS || action.type == PLANES_GET_ALL_SUCCESS || action.type == MOTIVOS_GET_ALL_SUCCESS ) {
			dispatch(successInicial());
		}
	};

export const processError =
	({ dispatch }) =>
	(next) =>
	(action) => {
		next(action);
		if (action.type === POPUP_GET_ALL_ERROR || action.type == USUARIOS_GET_ALL_ERROR || action.type == CEMAPS_GET_ALL_ERROR || action.type == PLANES_GET_ALL_ERROR || action.type == MOTIVOS_GET_ALL_ERROR) {
			dispatch(noSuccessInicial());
		}
	};

export const middleware = [getInicial, processGet, processError];
