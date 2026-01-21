/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../redux/store";
import { connect } from "@brunomon/helpers/connect";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";

export class botonFlotanteConLabel extends connect(store, SCREEN, MEDIA_CHANGE)(LitElement) {
	constructor() {
		super();
		this.top = "";
		this.bottom = "";
		this.left = "";
		this.right = "";
		this.imagen = null;
		this.texto = "";
	}

	static get styles() {
		return css`
			:host {
				display: grid;
				position: absolute;
				grid-template-rows: max-content max-content;
				gap: 0.2rem;
				height: max-content;
				width: max-content;
				background-color: transparent;
				justify-items: center;
			}

			.boton-flotante-con-label {
				height: 2.4rem;
				width: 2.4rem;
				background-color: var(--secundario);
				border-radius: 50%;
				border: 0;
				align-items: center;
				justify-content: center;
				box-shadow: 8px 8px 16px -10px var(--on-formulario);
				cursor: pointer;
				z-index: 20;
				-webkit-tap-highlight-color: transparent;
				transition-duration: 0.5s;
			}
			.boton-flotante-con-label:active {
				transform: scale(1.2);
			}
			.boton-flotante-con-label svg {
				display: flex;
				fill: var(--on-secundario);
				fill-opacity: 1;
				height: 1.6rem;
				width: 1.6rem;
				transition-duration: 0.5s;
			}
			.boton-flotante-con-label:active svg {
				transform: scale(0.6);
			}
			.boton-flotante-con-label-label {
				font-family: inherit;
				font-size: 0.6rem;
				text-align: center;
			}
		`;
	}
	firstUpdated() {
		super.firstUpdated();
	}
	willUpdate(changedProperties) {
		if (changedProperties.has("top")) {
			this.style.top = this.top;
		}
		if (changedProperties.has("bottom")) {
			this.style.bottom = this.bottom;
		}
		if (changedProperties.has("left")) {
			this.style.left = this.left;
		}
		if (changedProperties.has("right")) {
			this.style.right = this.right;
		}
		if (changedProperties.has("imagen")) {
		}
		if (changedProperties.has("texto")) {
		}
	}
	render() {
		return html`
			<button class="boton-flotante-con-label" @click="${this.clic}">${this.imagen}</button>
			<div class="boton-flotante-con-label-label">${this.texto}</div>
		`;
	}

	clic(e) {
		this._botonFlotanteConLabelClick(e);
	}
	_botonFlotanteConLabelClick(e) {}

	stateChanged(state, name) {}
	static get properties() {
		return {
			top: {
				type: String,
				reflect: true,
			},
			bottom: {
				type: String,
				reflect: true,
			},
			left: {
				type: String,
				reflect: true,
			},
			right: {
				type: String,
				reflect: true,
			},
			imagen: {
				type: Object,
				reflect: true,
			},
			texto: {
				type: String,
				reflect: false,
			},
		};
	}
}
window.customElements.define("boton-flotante-con-label", botonFlotanteConLabel);
