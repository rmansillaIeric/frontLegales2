/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers";
import { goTo } from "../../../redux/routing/actions";
import { isInLayout } from "../../../redux/screens/screenLayouts";
import { SVGS } from "../../../../assets/icons/svgs";
import { showWarning, showAlert } from "../../../redux/ui/actions";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";

const SHOW = "pageVerUsuario.show.timeStamp";

export class verUsuario extends connect(store, SHOW)(LitElement) {
    constructor() {
        super();
        this.hidden = true;
    }
    static get styles() {
        return css`
			${dmdInput}
			${dmdSelect}
            :host{
            }
            :host[hidden] {
                display: none;
            }
            dialog{
                display:grid;
                grid-auto-flow: row;
				padding:0;
				border:0;
				border-radius: 0.4rem;
                background-color:#ECE6EE;
                color: #1E1C21;
                padding:.7rem .6rem .5rem .6rem;
            }
            dialog::backdrop{
                background-color: rgba(0, 0, 0,.5);
                -webkit-backdrop-filter: blur(1px);
                backdrop-filter: blur(1px);
           }
            :host {
              animation: fade-out 0.7s ease-out;
            }
            :host[open] {
                animation: fade-in 0.7s ease-out;
            }
            :host[open]::backdrop {
                animation: backdrop-fade-in 0.7s ease-out forwards;
            }
            .header{
                font-size:var(--font-header-h1-menos-family);
                font-weight:600;
                padding-bottom: .5rem;
                text-align: left;
            }
            .body{
                width: 20rem;
                border-top: solid 1px #959595;
                color: #7e7e7e;
                padding:.5rem 0;
                text-align: left;
            }
            .footer{
                padding-top: .6rem;
                justify-self: right;
            }
            button{
                border:0;
                background-color:transparent;
                color: #6A5898;
                font-size:.7rem;
                font-weight:700;
                cursor:pointer;
            }
                
        `;
    }
    render() { 
        return html`<dialog>
            <div class="header">Mis datos</div>
            <div class="body">
                <div id="div_id" class="dmd-input">
					<label>Id</label>
					<input readonly type="text" id="id" value="${store.getState().miPerfil.id}" />
					<div>Falta su Usuario</div>
					<span>Debe ingresar su Usuario</span>
					${SVGS["INFO"]}
				</div>
                <div id="div_usuario" class="dmd-input">
					<label>Usuario</label>
					<input readonly type="text1" id="usuario" value=${store.getState().miPerfil.apellido + ", " + store.getState().miPerfil.nombre} />
					<div>Falta su Usuario</div>
					<span>Debe ingresar su Usuario</span>
					${SVGS["INFO"]}
				</div> 
                <div id="div_mail" class="dmd-input">
					<label>Correo</label>
					<input readonly type="text2" id="usuario2" value=${store.getState().miPerfil.email} />
					<div>Falta su Usuario</div>
					<span>Debe ingresar su Usuario</span>
					${SVGS["INFO"]}
				</div>       
                <div id="div_contacto" class="dmd-input">
					<label>Contacto</label>
					<input readonly type="text3" id="usuario3" value=${store.getState().miPerfil.contacto} />
					<div>Falta su Usuario</div>
					<span>Debe ingresar su Usuario</span>
					${SVGS["INFO"]}
				</div>   
                <div id="selectRoles" class="dmd-select" helper>
					<label>Roles</label>
					<select id="txtTipoDocumento" >
                        ${store.getState().miPerfil.roles ? store.getState().miPerfil.roles.map((item, index) => {
            				return html`
                            <option value="">${item}</option>
                        `}) : ""  };
					</select>
					<div></div>
					<span></span>
					${SVGS["INFO"]}
				</div>       
            </div>
            <div class="footer">
                <button @click="${this.cerrar}">
                    <div>OK</div>
                </button>
            </div>
        </dialog>`
    }


    stateChanged(state, name) {
        this.mediaSize = state.ui.media.size;
        this.hidden = true;
        this.current = state.screen.name;
        const haveBodyArea = isInLayout(state, this.area);
        const SeMuestraEnUnasDeEstasPantallas = "-verUsuario-".indexOf("-" + state.screen.name + "-") != -1;
        if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
            this.hidden = false;
            this.update();
        }
        if (name == SHOW) {
            this.titulo = state.ui.alert.titulo;
            this.mensaje = state.ui.alert.mensaje;
            this.renderRoot.querySelector("dialog").showModal();
            this.hidden = false;
        }
    }
    cerrar(e) {
        e.stopPropagation();
        this.renderRoot.querySelector("dialog").close();
        this.hidden = true;
    }
    static get properties() {
        return {
            hidden: {
                type: Boolean,
                reflect: true,
            },
            titulo: { type: String, reflect: true },
            mensaje: { type: String, reflect: true },
        };
    }
}
window.customElements.define("ver-usuario", verUsuario);
