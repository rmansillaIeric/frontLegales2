/** @format */

import { html, LitElement, css } from "lit";
import { connect } from "@brunomon/helpers";
import { store } from "../redux/store";
import { layoutsCSS } from "../views/ui/layouts";
import { getLayout } from "../redux/screens/screenLayouts";
import { goTo } from "../redux/routing/actions";
//import { spinner } from "@brunomon/template-lit/src/views/css/spinner";
import { gridLayout } from "@brunomon/template-lit/src/views/css/gridLayout";
import { SpinnerControl } from "./componentes/spinner";

import { pantallaWarning } from "./componentes/warning";
import { AlertControl } from "./componentes/alert";
import { ConfirmControl } from "./componentes/confirm";

import { gridSimple } from "../views/componentes/gridSimple";
import { botonFlotanteConLabel } from "../views/componentes/botonFlotanteConLabel";
import { errorPagina } from "./componentes/errorPagina";
import { splashScreen } from "./sistema/splash/splash";
import { loginScreen } from "./sistema/registracion/login";
import { inicialScreen } from "./sistema/inicial/inicial";
import { verUsuario } from "./sistema/usuarios/verUsuario";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";
const SELECTION = "ui.menu.timeStamp";

export class viewManager extends connect(store, MEDIA_CHANGE, SCREEN, SELECTION)(LitElement) {
    constructor() {
        super();
        window.onpopstate = (event) => {
            if (event.state) {
                store.dispatch(goTo(event.state.option, true));
            } else {
                window.history.back();
            }
        };
        window.onkeyup = (event) => {
            if (event.altKey && event.keyCode == 107) {
                const html = document.querySelector("html");
                if (html.style.fontSize == "2.3vh") return;
                if (html.style.fontSize == "") html.style.fontSize = "2.2vh";
                html.style.fontSize = parseFloat(html.style.fontSize.replace("vh", "")) + 0.2 + "vh";
            }
            if (event.altKey && event.keyCode == 109) {
                const html = document.querySelector("html");
                if (html.style.fontSize == "0.5vh") return;
                if (html.style.fontSize == "") html.style.fontSize = "2.3vh";
                html.style.fontSize = parseFloat(html.style.fontSize.replace("vh", "")) - 0.2 + "vh";
            }
        };
    }

    static get styles() {
        return css`
            ${layoutsCSS}
            ${gridLayout}
            :host {
                display: grid;
                padding: 0;
                background-color: var(--aplicacion);
            }

            :host::-webkit-scrollbar {
                width: 0.5vw;
                cursor: pointer;
            }
            :host::-webkit-scrollbar([media-size="small"]) {
                display: none;
            }
            :host::-webkit-scrollbar-thumb {
                background: var(--secundario);
                border-radius: 5px;
            }
            #spinner {
                position: absolute;
                z-index: 2000;
                height: 3rem;
                width: 3rem;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
        `;
    }

    render() {
        return html`
            <spinner-control id="spinner" aro></spinner-control>


            <solicitar-autorizacion id="solicitarAutorizacion" class="body"></solicitar-autorizacion>
            <esperar-autorizacion id="esperarAutorizacion" class="body"></esperar-autorizacion>

            <splash-screen id="splash"></splash-screen>
            <login-screen id="login"></login-screen>
            <inicial-screen id="inicial"></inicial-screen>
            <ver-usuario id="verUsuario" class="body"></ver-usuario>

            <pantalla-warning id="warning"></pantalla-warning>
            <alert-control></alert-control>
            <confirm-control></confirm-control>
        `;
    }

    stateChanged(state, name) {
        if (name == MEDIA_CHANGE || name == SCREEN) {
            this.mediaSize = state.ui.media.size;
            this.orientation = state.ui.media.orientation;
            this.layout = getLayout(state).name;
            if (!window.MSStream && /iPad|iPhone|iPod/.test(navigator.userAgent)) {
                if ("standalone" in window.navigator && window.navigator.standalone) {
                    this.style.height = document.documentElement.offsetHeight ? document.documentElement.offsetHeight : window.innerHeight + "px";
                } else {
                    if (state.ui.media.orientation == "portrait") {
                        this.style.height = window.innerHeight < window.innerWidth ? window.innerWidth : window.innerHeight + "px";
                    } else {
                        this.style.height = window.innerHeight > window.innerWidth ? window.innerWidth : window.innerHeight + "px";
                    }
                }
            }
        }
        this.update();
    }

    static get properties() {
        return {
            mediaSize: {
                type: String,
                reflect: true,
                attribute: "media-size",
            },
            layout: {
                type: String,
                reflect: true,
            },
            orientation: {
                type: String,
                reflect: true,
            },
        };
    }
}

window.customElements.define("view-manager", viewManager);
