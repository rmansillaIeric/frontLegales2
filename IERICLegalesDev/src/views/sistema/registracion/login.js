/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers";
import { goTo } from "../../../redux/routing/actions";
import { isInLayout } from "../../../redux/screens/screenLayouts";
import { SVGS } from "../../../../assets/icons/svgs";
import { showWarning, showAlert } from "../../../redux/ui/actions";
import { IMAGES } from "../../../../assets/images/images";
import { dmdButton } from "../../css/dmdButton";
import { dmdPassword } from "../../css/dmdPassword";
import { dmdInput } from "../../css/dmdInput";

import { set as setUsuario } from "../../../redux/miPerfil/actions";
import { logueo } from "../../../redux/usuarios/actions";

const SHOW = "pageLogin.show.timeStamp";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";

const LOGUEO_OK = "usuarios.logueo.timeStamp";
const LOGUEO_ERROR = "usuarios.logueo.errorTimeStamp";

export class loginScreen extends connect(store, SHOW,LOGUEO_OK, LOGUEO_ERROR, MEDIA_CHANGE, SCREEN)(LitElement) {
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
			:host {
				display: grid;
				position: relative;
				height: 100vh;
				width: 100vw;
				background-color: var(--formulario);
				grid-template-columns: 45% 55%;
				padding:0;
			}
			:host([hidden]) {
				display: none;
			}
			:host::-webkit-scrollbar {
				display: none;
			}
			#fondo{
				background-image: url("https://www.uocra.net/imagenes/fondo.png");
    			background-repeat: no-repeat;
    			background-size: cover;
				background-position: center top;
				min-width:10rem;
			}
			#cuerpo{
				display: grid;
				position: relative;
				width: 35vw;
				align-self: flex-start;
				justify-self: center;
			}
			#titulo {
				font-size: var(--font-header-h1-size);
				padding-top: 4rem;
				height: 2rem;
				justify-self: center;
			}
			hr {
				border-top: 1.2px solid var(--on-formulario);
				width: 100%;
			}
			#div_usuario{
				margin: 20px 5px 0 5px;
			}
			#div_clave{
				margin: 20px 5px 20px 5px;
			}
			.dmd-button {
				justify-self: center;
				width:33.5vw;
			}
			.btnfont {
				font-size: 0.8rem !important;
				padding: 0;
				justify-self: flex-start;
			}

		`;
	}
	get _usuario() {
		return this.shadowRoot.querySelector("#usuario");
	}
	get _clave() {
		return this.shadowRoot.querySelector("#clave");
	}


	render() {
		return html`

			<div id="fondo" >
			</div>
			<div id="cuerpo">
				<div id="titulo">
					Inicio de Sesión
				</div>
				<hr>
				<div id="div_usuario" class="dmd-input" helper>
					<label>Usuario</label>
					<input type="text" id="usuario" placeholder="jose" value="" />
					<div>Falta su Usuario</div>
					<span>Debe ingresar su Usuario</span>
					${SVGS["INFO"]}
				</div>

				<div id="div_clave" class="dmd-password" helper>
					<label>Contraseña</label>
					<input type="password" id="clave"  class="dmdpasswordinput" value="" />
					<div>Falta su Contraseña</div>
					<span>Debe ingresar su Contraseña</span>
					<svg class="svg-error" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="24" height="24" viewBox="0 0 24 24"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12C2,17.52 6.48,22 12,22C17.52,22 22,17.52 22,12C22,6.48 17.52,2 12,2M12,20C7.58,20 4,16.42 4,12C4,7.58 7.58,4 12,4C16.42,4 20,7.58 20,12C20,16.42 16.42,20 12,20Z" /></svg>
					<svg class="svg-ojo" @click="${this.dmdPassword}" id="Layer_1" data-name="Layer 1" width="25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><title>eye-glyph</title><path d="M320,256a64,64,0,1,1-64-64A64.07,64.07,0,0,1,320,256Zm189.81,9.42C460.86,364.89,363.6,426.67,256,426.67S51.14,364.89,2.19,265.42a21.33,21.33,0,0,1,0-18.83C51.14,147.11,148.4,85.33,256,85.33s204.86,61.78,253.81,161.25A21.33,21.33,0,0,1,509.81,265.42ZM362.67,256A106.67,106.67,0,1,0,256,362.67,106.79,106.79,0,0,0,362.67,256Z"/></svg>
					<svg class="svg-ojo" @click="${this.dmdPassword}" hidden id="Layer_2" data-name="Layer 2" width="25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><title>eye-disabled-glyph</title><path d="M409.84,132.33l95.91-95.91A21.33,21.33,0,1,0,475.58,6.25L6.25,475.58a21.33,21.33,0,1,0,30.17,30.17L140.77,401.4A275.84,275.84,0,0,0,256,426.67c107.6,0,204.85-61.78,253.81-161.25a21.33,21.33,0,0,0,0-18.83A291,291,0,0,0,409.84,132.33ZM256,362.67a105.78,105.78,0,0,1-58.7-17.8l31.21-31.21A63.29,63.29,0,0,0,256,320a64.07,64.07,0,0,0,64-64,63.28,63.28,0,0,0-6.34-27.49l31.21-31.21A106.45,106.45,0,0,1,256,362.67ZM2.19,265.42a21.33,21.33,0,0,1,0-18.83C51.15,147.11,148.4,85.33,256,85.33a277,277,0,0,1,70.4,9.22l-55.88,55.88A105.9,105.9,0,0,0,150.44,270.52L67.88,353.08A295.2,295.2,0,0,1,2.19,265.42Z"/></svg>
				</div>

				<button class="dmd-button" normal bordeRedondo @click=${this.iniciar}>Ingresar</button>
				<div style="padding-top:2rem"></div>
			</div>
		`;
	}

	stateChanged(state, name) {
		if (name == SCREEN || name == MEDIA_CHANGE) {
			this.mediaSize = state.ui.media.size;
			this.hidden = true;
			this.current = state.screen.name;
			const haveBodyArea = isInLayout(state, this.area);
			const SeMuestraEnUnasDeEstasPantallas = "-login-loginInicial-".indexOf("-" + state.screen.name + "-") != -1;
			if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
				//this.shadowRoot.getElementById("fondo").style.backgroundImage = "url('./fondo.png')";
				this.hidden = false;
				if (this.shadowRoot.querySelector("#usuario") && window.localStorage.getItem("user") && this.shadowRoot.querySelector("#usuario").value == "") {
					this.shadowRoot.querySelector("#usuario").value = window.localStorage.getItem("user");
				}
				if (this.shadowRoot.querySelector("#clave")) {
					if (window.localStorage.getItem("clave") && this.shadowRoot.querySelector("#clave").value == "") {
						this.shadowRoot.querySelector("#clave").value = window.localStorage.getItem("clave");
					} else {
						//this.shadowRoot.querySelector("#clave").value = "";
					}
				}
				this.update();
			}
		}
		if (name == SHOW) {
			store.dispatch(goTo("login"));
		}
		if (name == LOGUEO_OK) {
			store.dispatch(goTo("consultaReferidos"));
		}
		if (name == LOGUEO_ERROR) {
			//store.dispatch(showWarning("Error", "Usuario o Clave incorrecto", "fondoAmarillo", 4000));
			store.dispatch(showAlert("Inicio de sesion","Usuario o Clave incorrecto. Intente nuevamente")) ;
			
		}
	}

	iniciar() {
	[].forEach.call(this.shadowRoot.querySelectorAll("[error]"), (element) => {
		element.removeAttribute("error");
	});
	let usuario = this._usuario;
	let clave = this._clave;
	var ok = true;
	if (usuario.value == "") {
		ok = false;
		usuario.setAttribute("error", "");
	}
	if (clave.value == "") {
		ok = false;
		clave.setAttribute("error", "");
	}
	if (ok) {
		fetch("https://localhost:44372/api/Account/login", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				userNameOrEmail: usuario.value,
				password: clave.value,
			}),
		})
			.then(async (response) => {
				if (!response.ok) {
					throw new Error("Error en la respuesta del servidor");
				}
				const data = await response.json();
				localStorage.setItem("token", data.token);

				let r = {
					"id": "aa2",
					"apellido": "Dominguez",
					"nombre": "Manuel",
					"email": "mdominguez@uoca.org",
					"activo": true,
					"contacto": "int 4226",
					"roles": ["supervisor", "usuario"],
				};

				store.dispatch(setUsuario(data || r));
				store.dispatch(goTo("inicial"));

				//window.localStorage.setItem("user", usuario.value);
				//window.localStorage.setItem("clave", clave.value);
			})
			.catch((error) => {
				console.error(" Error en login:", error);
				store.dispatch(
					showAlert("Inicio de sesión", "Usuario o Clave incorrectos. Intente nuevamente")
				);
			});

	} else {
		store.dispatch(
			showAlert("Inicio de sesion", "Usuario o Clave incorrecto.\n Intente nuevamente")
		);
		//store.dispatch(showWarning("Datos erroneos", "Usuario o Password inexistente, intente nuevamente", "fondoAmarillo", 4000));
	}
}


	dmdPassword() {
		var x = this.shadowRoot.getElementById("clave");
		var l1 = this.shadowRoot.getElementById("Layer_1");
		var l2 = this.shadowRoot.getElementById("Layer_2");
		if (x.type === "password") {
		  x.type = "text";
		  l1.setAttribute('hidden', "");
		  l2.removeAttribute('hidden');
		} else {
		  x.type = "password";
		  l1.removeAttribute('hidden');
		  l2.setAttribute('hidden', "");
		}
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
window.customElements.define("login-screen", loginScreen);
