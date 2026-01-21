/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../redux/store";
import { connect } from "@brunomon/helpers/connect";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";

export class gridSimple extends connect(store, SCREEN, MEDIA_CHANGE)(LitElement) {
	constructor() {
		super();
		this.items = null;
		this.columnas = null;
		this.titulo = "";
		this.alto = "-1";
		this.ancho = "-1";
	}

	static get styles() {
		return css`
			:host {
				position: relative;
				display: grid;
				height: 0;
				width: 0;
				align-content: start;
				overflow: hidden;
				transition: height 1s;
			}
			:host[hidden] {
				display: none;
			}
			:host::-webkit-scrollbar {
				display: none;
			}
			#gs-grilla {
				display: grid;
				position: relative;
				height: inherit;
				width: inherit;
				grid-auto-flow: row;
				align-content: start;
				gap: 0.4rem;
			}
			#gs-grilla-titulo {
				display: grid;
				position: relative;
				top: 0;
				background-color: var(--blanco);
				text-align: center;
				color: var(--on-formulario);
				font-family: var(--font-header-h1-family);
				font-size: var(--font-header-h1-size);
				padding: 0.2rem 0;
				gap: 0.2rem;
			}
			#gs-grilla-row-titulo0 {
				border-bottom: solid 1px var(--on-formulario-separador);
			}
			#gs-grilla-row-titulo {
				display: grid;
				width: 100%;
				grid-auto-flow: column;
				text-align: center;
				justify-content: left;
				gap: 0.8rem;
			}
			#gs-grilla-row-titulo-cabecera {
				color: var(--on-formulario);
				font-family: var(--font-header-h1-menos-family);
				font-size: var(--font-header-h1-menos-size);
			}
			#gs-grilla-cuerpo {
				display: grid;
				position: relative;
				grid-auto-flow: row;
				align-content: flex-start;
				gap: 0.4rem;
				overflow-y: auto;
			}
			.gs-grilla-row-detalle {
				display: grid;
				height: max-content;
				grid-auto-flow: column;
				justify-content: left;
				align-items: center;
				gap: 0.8rem;
			}
			.gs-grilla-row-detalle[seleccionado] {
				background-color: var(--on-formulario-separador);
			}
			.gs-grilla-row-detalle-campo {
				text-align: right;
				color: var(--on-formulario);
				font-family: var(--font-header-h1-menos-family);
				font-size: var(--font-header-h1-menos-size);
			}
			svg {
				fill: var(--on-formulario);
			}
		`;
	}
	firstUpdated() {
		super.firstUpdated();
	}
	willUpdate(changedProperties) {
		if (changedProperties.has("mostrar")) {
			if (this.style.height != this.alto) this.style.height = this.alto;
			if ((this.ancho = "0")) {
				this.ancho = "inherit";
				this.style.width = "inherit";
			} else {
				if (this.style.width != this.ancho) this.style.width = this.ancho;
			}
			if (!this.items) {
				[].forEach.call(this.shadowRoot.querySelectorAll(".gs-grilla-row-detalle"), (element) => {
					element.remove();
				});
			}
			let filaSeleccionada = this.shadowRoot.querySelectorAll("[seleccionado]")[0];
			if (filaSeleccionada) {
				filaSeleccionada.removeAttribute("seleccionado");
			}
			let filaPrimera = this.shadowRoot.querySelectorAll(".gs-grilla-row-detalle")[0];
			if (filaPrimera) {
				setTimeout(() => {
					filaPrimera.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
				}, 300);
			}
		}
		if (changedProperties.has("vaciar")) {
			this.style.height = "8vh";
			[].forEach.call(this.shadowRoot.querySelectorAll(".gs-grilla-row-detalle"), (element) => {
				element.remove();
			});
		}
		if (changedProperties.has("ocultar")) {
			this.style.height = "0";
		}
		if (changedProperties.has("ancho")) {
			this.style.width = this.ancho;
		}
		if (changedProperties.has("alto")) {
			this.style.height = this.alto;
		}
		if (changedProperties.has("items")) {
		}
	}
	render() {
		return html`
			<div id="gs-grilla">
				<div id="gs-grilla-titulo">
					<div id="gs-grilla-row-titulo0">${this.titulo}</div>
					<div id="gs-grilla-row-titulo">
						${this.columnas
							? this.columnas.map((item, index) => {
									return html` <div id="gs-grilla-row-titulo-cabecera" style="width:${item.width};text-align: center;">${item.titulo}</div> `;
							  })
							: ""}
					</div>
				</div>
				<div id="gs-grilla-cuerpo">
					${this.items
						? this.items.map((item, index) => {
								return html` <div id=${this.id + index} class="gs-grilla-row-detalle">
									${this.columnas
										? this.columnas.map((columna, index) => {
												return html` <div class="gs-grilla-row-detalle-campo" .item=${item} .columna=${columna} style="width:${columna.width};text-align: ${columna.align};cursor:${columna.seleccion ? "pointer" : "auto"}" @click=${this.seleciona.bind(this)}>${typeof columna.campo === "string" ? item[columna.campo] : columna.campo}</div> `;
										  })
										: ""}
								</div>`;
						  })
						: ""}
					<div style="height:5vh"></div>
					<div style="height:5vh"></div>
					<div style="height:5vh"></div>
					<div style="height:5vh"></div>
					<div style="height:5vh"></div>
					<div style="height:5vh"></div>
				</div>
			</div>
		`;
	}

	seleciona(e) {
		let item = e.currentTarget.item;
		let columna = e.currentTarget.columna;
		if (columna.seleccion) {
			let parentDiv = e.currentTarget.parentNode;
			[].forEach.call(this.shadowRoot.querySelectorAll("[seleccionado]"), (element) => {
				element.removeAttribute("seleccionado");
			});
			parentDiv.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
			parentDiv.setAttribute("seleccionado", null);
			this._gridSimpleRetornaOpcion(e);
		}
	}
	_gridSimpleRetornaOpcion(e) {}

	stateChanged(state, name) {}
	static get properties() {
		return {
			items: {
				type: Object,
				reflect: false,
			},
			columnas: {
				type: Object,
				reflect: false,
			},
			titulo: {
				type: String,
				reflect: false,
			},
			alto: {
				type: String,
				reflect: true,
			},
			ancho: {
				type: String,
				reflect: true,
			},
			mostrar: {
				type: Number,
				reflect: false,
			},
			ocultar: {
				type: Number,
				reflect: false,
			},
			vaciar: {
				type: Number,
				reflect: false,
			},
		};
	}
}
window.customElements.define("grid-simple-control", gridSimple);
