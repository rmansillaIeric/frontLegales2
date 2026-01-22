/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { SVGS } from "../../../../assets/icons/svgs";
import { dmdButton } from "../../css/dmdButton";
import { dmdSelect } from "../../css/dmdSelect";
import { showWarning, showConfirm } from "../../../redux/ui/actions";
import { obtenerEstadosLegajo } from "./obtenerEstados";

import { aceptar, cancelar } from "../../../redux/pageAbmFiscalizacionFiltro/actions";

export class editFicalizacionEstado extends connect(store)(LitElement) {
	constructor() {
		super();
		this.mostrar = false;
		this.estadosLegajo = [];
		this._data = {};
	}

	// Getter y setter de data
	set data(value) {
		this._data = value || {};
		if (this.estadosLegajo.length && this._data.estadoDescripcion) {
			const estadoEncontrado = this.estadosLegajo.find(
				(e) => e.nombre === this._data.estadoDescripcion
			);
			if (estadoEncontrado) {
				this._data.estadoId = estadoEncontrado.id;
			}
		}
		this.requestUpdate();
	}
	get data() {
		return this._data;
	}

	static get styles() {
		return css`
			${dmdSelect}
			${dmdButton}
			:host {
				display: grid;
			}
			:host([hidden]) {
				display: none;
			}
			dialog {
				padding: 0;
				border: 0;
				border-radius: 0.4rem;
			}
			dialog::backdrop {
				background-color: rgba(0, 0, 0, 0.5);
				-webkit-backdrop-filter: blur(1px);
				backdrop-filter: blur(1px);
			}
		   #div-cuerpo {
				display: grid;
				height: auto;
				background-color: var(--formulario);
				font-size: var(--font-header-h1-menos-size);
				justify-content: center;
				align-content: flex-start;
				grid-gap: 0.2rem;
				padding-bottom: 0.5rem;
				box-sizing: border-box;
				border: 0;
				border-radius: 0.4rem;
				min-width: 250px;
				box-shadow: 0 0 10px rgba(0,0,0,0.25);
			}
		  #div-titulo {
				display: grid;
				place-items: center;
				position: relative;
				height: 65px;
				background-color: var(--primario);
				color: var(--on-primario);
				font-size: 22px;
				padding: 0 1.6rem;
				box-sizing: border-box;
				border-radius: 0.4rem 0.4rem 0 0;
			}

	   #div-detalle {
				display: grid;
				width: 250px;
				height: 130px;
				/* padding: 0.5rem 0rem; */
				font-size: var(--font-header-h2-size);
				align-items: center;
				gap: 0.5rem;
				margin: 0 auto;
			}
			#div-botones {
				display: grid;
				grid-template-columns: min-content min-content;
				padding-top: 0.5rem;
				gap: 0.5rem;
				justify-content: right;
				padding-right: 0.4rem;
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

			#div-titulo .dmd-grid-cerrar-detalle svg path:last-child {
			fill: var(--fondo);
			}
			.texto-ayuda {
			font-size: 0.5rem;
			color: var(--text-secondary);
			line-height: 1.3;
			}
			.texto-ayuda .bold {
			font-weight: bold;
			}

		`;
	}
	_actualizarEstado(itemActualizado) {
		this.dispatchEvent(new CustomEvent("estado-cambiado", {
			detail: itemActualizado,
			bubbles: true,
			composed: true
		}));
	}
	connectedCallback() {
		super.connectedCallback();
		this.estadosLegajos();
	}
	async estadosLegajos() {
		const data = await obtenerEstadosLegajo();
		this.estadosLegajo = [...data];

		// Sincronizamos con el estado actual
		if (this._data?.estadoDescripcion) {
			const estadoEncontrado = this.estadosLegajo.find(
				(e) => e.nombre === this._data.estadoDescripcion
			);
			if (estadoEncontrado) {
				this._data.estadoId = estadoEncontrado.id;
			}
		}

		this.requestUpdate();
	}

	willUpdate(changedProperties) {
		if (changedProperties.has("hidden")) {
			const dialog = this.shadowRoot.getElementById("dialogo");
			if (dialog) {
				if (!this.hidden) {
					dialog.showModal();
				} else {
					dialog.close();
				}
			}
		}
	}

	render() {
		const selectedId = this._data?.estadoId ?? "";

		return html`
			<dialog id="dialogo">
				<div id="div-cuerpo">
					<div id="div-titulo">Cambio de estado
					  <div class="dmd-grid-cerrar-detalle" @click=${this.cancelar}>
								${SVGS["CLOSE"]}
						</div>	
					</div>
				<div id="div-detalle">
				<p class="texto-ayuda">
					Seleccione el nuevo estado para el Legajo
					<span class="bold">
					${this._data?.actaDeObra || "Sin Acta"}
					</span>.
				</p>
					<div id="selectOpcion" class="dmd-select" helper>
						<label>Estado</label>
						<select id="estado" >
							<option value="" selected>Seleccione estado</option>
							${this.estadosLegajo.length
				? this.estadosLegajo.map(
					(item) =>
						html`<option value="${item.id}">${item.nombre}</option>`
				)
				: html`<option disabled>Cargando...</option>`}
						</select>
						${SVGS["INFO"]}
					</div>
  </div>
					<div id="div-botones">
						<button class="dmd-button" soloTexto @click="${this.cancelar}">Cancelar</button>
						<button class="dmd-button" normal bordeRedondo @click="${this.aceptar}">Aceptar</button>
					</div>
				</div>
			</dialog>
		`;
	}
	async aceptar() {
		const estadoSelect = this.shadowRoot.getElementById("estado");
		const nuevoEstadoId = estadoSelect?.value;
		const legajoId = this._data?.legajoId;
		const estadoActualId = String(this._data?.estadoId ?? "");

		// Validaciones
		if (!nuevoEstadoId) {
			return store.dispatch(
				showWarning(
					"",
					"Debe seleccionar un estado",
					"fondoAmarillo",
					4000
				)
			);
		}
		if (!nuevoEstadoId || nuevoEstadoId === estadoActualId) {
			return store.dispatch(
				showWarning(
					"",
					"Debe seleccionar un estado diferente al actual",
					"fondoAmarillo",
					4000
				)
			);
		}

		if (!this.estadosLegajo.some((e) => e.id === nuevoEstadoId)) {
			return store.dispatch(
				showWarning("Error", "El estado seleccionado no es válido", "fondoError", 4000)
			);
		}

		try {
			const token = localStorage.getItem("token");
			const response = await fetch("https://localhost:44372/v1/legajos/CambiarEstado", {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					"Authorization": `Bearer ${token}`,
				},
				body: JSON.stringify({
					legajoId,
					nuevoEstadoId,
					fechaCambioEstado: new Date().toISOString(),
				}),
			});

			if (response.ok) {
				const nuevoEstadoNombre =
					this.estadosLegajo.find((e) => e.id == nuevoEstadoId)?.nombre ?? "";
				const fechaCambio = new Date().toLocaleDateString("es-AR");

				this.dispatchEvent(
					new CustomEvent("estado-actualizado", {
						detail: {
							legajoId,
							nuevoEstadoId,
							nuevoEstadoDescripcion: nuevoEstadoNombre,
							fechaUlitmoEstado: fechaCambio,
						},
						bubbles: true,
						composed: true,
					})
				);

				store.dispatch(
					showWarning("", "Estado actualizado correctamente.", "fondoAmarillo", 4000)
				);

				this.hidden = true;
			} else {
				const errorText = await response.text();
				console.error("Error del servidor:", errorText);
			}
		} catch (error) {
			console.error("Error de red:", error);
			store.dispatch(
				showWarning("Error de conexión", "No se pudo conectar con el servidor.", "fondoError", 4000)
			);
		}
	}

	cancelar() {
		this.hidden = true;
		store.dispatch(cancelar());
	}

	stateChanged(state, name) {
		this.hidden = true;
	}

	static get properties() {
		return {
			data: { type: Object },
			mostrar: { type: Boolean, reflect: true },
			hidden: { type: Boolean, reflect: true },
			estadosLegajo: { type: Array },
		};
	}
}

window.customElements.define("edit-ficalizacion-estado", editFicalizacionEstado);
