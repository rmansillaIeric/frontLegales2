/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { isInLayout } from "../../redux/screens/screenLayouts";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";

export class errorPagina extends connect(store, SCREEN, MEDIA_CHANGE)(LitElement) {
	constructor() {
		super();
		this.area = "body";
		this.current = "";
		this.hidden = true;
	}

	static get styles() {
		return css`
			:host {
				display: grid;
				position: relative;
				padding: 2rem;
				grid-gap: 2rem;
				grid-template-rows: 3rem 2rem;
				background: linear-gradient(60deg, var(--on-formulario), var(--on-aplicacion));
				border-radius: 0.4rem;
				height: max-content;
				width: max-content;
				align-self: center;
				justify-self: center;
				color: var(--formulario);
			}
			:host([hidden]) {
				display: none;
			}
			.titulo {
				font-size: 1.2rem;
				align-items: center;
				justify-items: center;
			}
			.cuerpo {
				font-size: 1rem;
			}
		`;
	}
	render() {
		return html`
			<div class="titulo">ERROR DE CARGA</div>
			<div class="cuerpo">Imposible cargar el sistemas, intente nuevamente.</div>
		`;
	}

	stateChanged(state, name) {
		if (name == SCREEN || name == MEDIA_CHANGE) {
			this.mediaSize = state.ui.media.size;
			this.hidden = true;
			this.current = state.screen.name;
			const haveBodyArea = isInLayout(state, this.area);
			const SeMuestraEnUnasDeEstasPantallas = "-errorPagina-".indexOf("-" + state.screen.name + "-") != -1;
			if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
				this.hidden = false;
			}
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
window.customElements.define("error-pagina", errorPagina);
