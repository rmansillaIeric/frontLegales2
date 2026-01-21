/** @format */

import { reducer as uiReducer } from "./ui/reducer";
import { reducer as screenReducer } from "./screens/reducer";
import { reducer as routingReducer } from "./routing/reducer";
import { reducer as apiReducer } from "./api/reducer";
import { reducer as autorizacionReducer } from "./autorizacion/reducer";

import { reducer as usuariosReducer } from "./usuarios/reducer";
import { reducer as miPerfilReducer } from "./miPerfil/reducer";
import { reducer as getCombinadosReducer } from "./getCombinados/reducer";

import { reducer as popupReducer } from "./popup/reducer";
import { reducer as pageLeftMenuReducer } from "./pageLeftMenu/reducer";
import { reducer as pageAbmFiscalizacionFiltroReducer } from "./pageAbmFiscalizacionFiltro/reducer";
import { reducer as pageAbmUsuariosReducer } from "./pageAbmUsuarios/reducer";
import { reducer as pageLoginReducer } from "./pageLogin/reducer";
import { reducer as pageVerUsuarioReducer } from "./pageVerUsuario/reducer";
import { reducer as pageAbmFiscalizacionReducer } from "./pageAbmFiscalizacion/reducer";
import { reducer as pageFiscalizacionDocumentoReducer } from "./pageFiscalizacionDocumento/reducer";
import { reducer as estadosReducer } from "./estados/reducer";
import { reducer as girosReducer } from "./giros/reducer";
import { reducer as tipoDocumentacionReducer } from "./tipoDocumentacion/reducer";

export const rootReducer = (state = {}, action) => {
	const presentacionesEstadosRed = state.presentacionesEstados;
	return {
		autorizacion: autorizacionReducer(state.autorizacion, action),
		api: apiReducer(state.api, action),
		ui: uiReducer(state.ui, action),
		screen: screenReducer(state.screen, action),
		routing: routingReducer(state.routing, action),

		usuarios: usuariosReducer(state.usuarios, action),
		miPerfil: miPerfilReducer(state.miPerfil, action),
		getCombinados: getCombinadosReducer(state.getCombinados, action),

		popup: popupReducer(state.popup, action),
		pageLeftMenu: pageLeftMenuReducer(state.pageLeftMenu, action),
		pageAbmFiscalizacionFiltro: pageAbmFiscalizacionFiltroReducer(state.pageAbmFiscalizacionFiltro, action),
		pageAbmUsuarios: pageAbmUsuariosReducer(state.pageAbmUsuarios, action),
		pageLogin: pageLoginReducer(state.pageLogin, action),
		pageVerUsuario: pageVerUsuarioReducer(state.pageVerUsuario, action),
		pageAbmFiscalizacion: pageAbmFiscalizacionReducer(state.pageAbmFiscalizacion, action),
		pageFiscalizacionDocumento:pageFiscalizacionDocumentoReducer(state.pageFiscalizacionDocumento, action),
		
		estados: estadosReducer(state.estados, action),
		giros: girosReducer(state.giros, action),
		tipoDocumentacion: tipoDocumentacionReducer(state.tipoDocumentacion, action),

	};
};
