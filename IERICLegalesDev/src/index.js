/** @format */

import {} from "../css/main.css";
import {} from "../css/media.css";
import {} from "../css/InterVariable.css";
import {} from "../css/fontSizes.css";
import {} from "../css/colors.css";
import {} from "../css/shadows.css";

import { store } from "./redux/store";
import { captureMedia } from "./redux/ui/actions";
import { goTo } from "./redux/routing/actions";
import { viewManager } from "./views/manager";
import { register as registerSW, activate as activateSW } from "./libs/serviceWorker";

import { getAll as getPopupAll } from "./redux/popup/actions";
import { getAll as getEstadosAll } from "./redux/estados/actions";
import { getAll as getGirosAll } from "./redux/giros/actions";
import { getAll as getTipoDocumentacionAll } from "./redux/tipoDocumentacion/actions";

if (process.env.NODE_ENV === "production") {
	registerSW();
	activateSW();
}

store.dispatch(getPopupAll());
store.dispatch(getEstadosAll());
store.dispatch(getGirosAll());
store.dispatch(getTipoDocumentacionAll());

store.dispatch(captureMedia());

//store.dispatch(goTo("splash"));
store.dispatch(goTo("inicial"));
//store.dispatch(goTo("abmFiscalizacion"));
//store.dispatch(goTo("abmUsuarios"));

console.log("Sirviendo datos de :" + SERVICE_URL);
