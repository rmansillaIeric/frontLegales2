/** @format */
import { AUTORIZACION, AUTORIZACION_SUCCESS, AUTORIZACION_ERROR, ACCEPT, ACCEPT_SUCCESS, ACCEPT_ERROR, ACEPTAR_USUARIO, ACEPTAR_USUARIO_SUCCESS, ACEPTAR_USUARIO_ERROR } from "./actions";

import { RESTAdd, RESTRequest, RESTUpdate } from "../rest/actions";
import { goTo } from "../routing/actions";
import { apiRequest, apiAction, apiFunction } from "../../redux/api/actions";
import { autorizacionFetch, acceptFetch, autorizacionAceptarUsuarioFetch } from "../fetchs";
import { autorizacion as autorizar } from "./actions";

export const processLogin =
    ({ dispatch, getState }) =>
    (next) =>
    (action) => {
        next(action);
        /*if (action.type === LOGIN_SUCCESS || action.type === LOGIN_SUCCESS_AUTO) {
           
        }*/
    };

export const processError =
    ({ dispatch }) =>
    (next) =>
    (action) => {
        next(action);
        /*if (action.type === LOGIN_ERROR || action.type === RENOVACION_ERROR || action.type === RECUPERO_ERROR || action.type == LOGON_ERROR || action.type == UPDATE_PROFILE_ERROR) {
        }*/
    };

export const autorizacion =
    ({ dispatch }) =>
    (next) =>
    (action) => {
        next(action);
        if (action.type === AUTORIZACION) {
            //dispatch(RESTRequest(autorizacionFetch, "?token=" + action.token, AUTORIZACION_SUCCESS, AUTORIZACION_ERROR, ""));
            dispatch({ type: AUTORIZACION_SUCCESS, payload: { receive: {} } });
        }
    };

export const middleware = [autorizacion, processLogin, processError];
