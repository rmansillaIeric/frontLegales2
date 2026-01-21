/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers";
import { goTo } from "../../../redux/routing/actions";
import { isInLayout } from "../../../redux/screens/screenLayouts";
import { SVGS } from "../../../../assets/icons/svgs";
import { showWarning,showAlert } from "../../../redux/ui/actions";
import { IMAGES } from "../../../../assets/images/images";
import { dmdButton } from "../../css/dmdButton";
import { dmdPassword } from "../../css/dmdPassword";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";

import { leftMenu } from "../../componentes/leftMenu";
import { popupControl } from "../../componentes/popup";
import { abmFiscalizacion } from "../fiscalizacion/abmFicalizacion";
import { FiscaInicio } from "../fiscalizacion/fiscalizacionInicio/FiscaInicio";
import { abmSumarios } from "../legales/sumarios/abmSumarios";
import { abmUsuarios } from "../usuarios/abmUsuarios";
import { Footer } from "../fiscalizacion/Footer";


import { show as showPopUp, hidden } from "../../../redux/popup/actions";


const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";
const LEFTMENU_ANCHO = "pageLeftMenu.cambiar_ancho.timeStamp";


export class inicialScreen extends connect(store, LEFTMENU_ANCHO, MEDIA_CHANGE, SCREEN)(LitElement) {
	constructor() {
		super();
		this.hidden = true;
		this.area = "body";
		this.current = ""; 
	}

	static get styles() {
		return css`
			${dmdButton}
			${dmdPassword}
			${dmdInput}
			${dmdSelect}
			:host {
				display: grid;
				position: relative;
				width: 100vw;
				height: 100vh;
				padding:0;
				grid-template-rows: 2.2rem 30rem;
				background-color:var(--aplicacion);
			}
			:host([hidden]) {
				display: none;
			}
			:host::-webkit-scrollbar {
				display: none;
			}
			#barra-superior{
				display: grid;
				position: relative;
				background-color: var(--on-secundario);
				grid-auto-flow: column;
    			justify-content: flex-end;
  				grid-gap: 1rem;
				box-sizing: border-box;
				padding-right: 1rem;
				align-self: center;
				height: 100%;
			}
			#barra-superior-titulo{
				display: grid;
				position: absolute;
				left:8rem;
				top:0.8rem;
				padding-left:1rem;
				/* font-size: var(--font-header-h1-size); */
				font-size:20px;			
				font-weight: 500;
				box-sizing: border-box;
			}
			#div-pagina{
				display:grid;
				position: relative;
				width: 100vw;
				height: inherit;
				background-color:transparent;
			}
			#div-imagen{
				position: absolute;
				top:0;
				bottom:0;
				left:0;
				right: 0;
				background-image: url("https://www.uocra.net/imagenes/fondoInicial.jpg");
    			background-repeat: no-repeat;
    			background-size: cover;
				background-position: center top;
				opacity: 0.3;
			}
			#div-cuerpo{
				position: relative;
				display:grid;
				top:0;
				bottom:0;
				left:8rem;
				right: 0;
				background-color: transparent;
			}

			
			.dmd-grid-cerrar-detalle {
				position: absolute;
				right: 0.3rem;
				top: 50%;
				transform: translateY(-50%);
				cursor: pointer;
			}
			.dmd-grid-cerrar-detalle svg {
				width: 30px;
				height: 30px;
            }
			.div-svgs{
				align-items: center;
				display: grid;
				background-color: transparent;
				cursor: pointer;
			}
			.div-svgs svg{
				width:1rem;
			} 
			app-footer {
				position: fixed;
				bottom:  0; 
				z-index: 2;         
				}

		`;
	}

	render() {
		return html`
			<div id="barra-superior" >
			${this.current === "abmFiscalizacion"
			? html`<div id="barra-superior-titulo">Gestión de Documento</div>`
			: null}

					<div class="div-svgs" @click=${this.clickCampana}>${SVGS["CAMPANA"]}</div>
					<div class="div-svgs" @click=${this.clickConfiguracio} >${SVGS["CONFIG"]}</div>
					<div class="div-svgs" @click=${this.clickUsuarios} >${SVGS["USER"]}</div>
			</div>	
			
			<div id="div-pagina">
				<div id="div-imagen"></div>
				<div id="div-cuerpo">
         <!--  	 <abm-fiscalizacion id="abmFiscalizacion" hidden></abm-fiscalizacion> -->                
				  <fiscalizacion-inicio id="fiscalizacioninicio" hidden ></fiscalizacion-inicio> 		
                  <abm-sumarios id="abmSumarios" hidden></abm-sumarios> 
					<abm-usuarios id="abmUsuarios" class="body"></abm-usuarios>
				</div>
				<app-footer></app-footer> 	
			</div>
		
			<left-menu id="leftMenu"></left-menu>
			<popup-control id="popup"></popup-control>

		`;
	}
	stateChanged(state, name) {

		if (name == SCREEN || name == MEDIA_CHANGE) {
			//actualiza la propiedad mediasize
			this.mediaSize = state.ui.media.size;
			this.hidden = true;
			//guarda el nombre de la pantalla actual
			this.current = state.screen.name;
			const haveBodyArea = isInLayout(state, this.area);
			const SeMuestraEnUnasDeEstasPantallas = "-inicial-".indexOf("-" + state.screen.name + "-") != -1;
			const pSplash = "-splash-".indexOf("-" + state.screen.name + "-") != -1;
			const pLogin = "-login-".indexOf("-" + state.screen.name + "-") != -1;
			if (haveBodyArea && ((!pSplash && !pLogin) || SeMuestraEnUnasDeEstasPantallas)) {
			//if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
				this.hidden = false;
				//si existe el menu lateral, se muestra
				if(this.shadowRoot.getElementById("leftMenu")){
					this.shadowRoot.getElementById("leftMenu").hidden=false;
				}
				//this.update();
			}
            //
			const fisca = this.shadowRoot.getElementById("fiscalizacioninicio");
			const usuarios = this.shadowRoot.getElementById("abmUsuarios");
			const sumarios = this.shadowRoot.getElementById("abmSumarios");

			if (state.screen.name === "abmFiscalizacion") {
				if (fisca) fisca.hidden = false;
				if (usuarios) usuarios.hidden = true;
				if (sumarios) sumarios.hidden = true;
			} else if (state.screen.name === "sumarios") {
				if (fisca) fisca.hidden = true;
				if (usuarios) usuarios.hidden = true;
				if (sumarios) sumarios.hidden = false;
			} else {
				if (fisca) fisca.hidden = true;
				if (usuarios) usuarios.hidden = false;
				if (sumarios) sumarios.hidden = true;
			}

		}
		if (name == LEFTMENU_ANCHO) {
			//ajustamos la posicion del contenido principal segun el ancho del menu
			this.shadowRoot.getElementById("div-cuerpo").style.left = this.shadowRoot.getElementById("leftMenu").ancho;
			this.shadowRoot.getElementById("barra-superior-titulo").style.left = this.shadowRoot.getElementById("leftMenu").ancho;
			this.update();

		}
	}

	clickCampana(e){ 
		let x = e.pageX
		let y = e.pageY
		store.dispatch(showPopUp("MENSAJE",null,x,y+14))
	}
	clickConfiguracio(e){
		let x = e.pageX
		let y = e.pageY
		store.dispatch(showPopUp("CONFIGURACION",null,x,y+14))
	}
	clickUsuarios(e){
		let x = e.pageX
		let y = e.pageY
		store.dispatch(showPopUp("USUARIOS",null,x,y+14))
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
			hidden: {
				type: Boolean,
				reflect: true,
			},
			area: {
				type: String,
			},
			current: {
				type: String,
				reflect: true,
			},
		};
	}
}
window.customElements.define("inicial-screen", inicialScreen);
