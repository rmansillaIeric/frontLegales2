/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";

import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";
import { dmdBuscar } from "../../css/dmdBuscar";

import { aceptar, cancelar } from "../../../redux/pageAbmFiscalizacionFiltro/actions";
import { showAlert } from "../../../redux/ui/actions";

const anchoMaxino = "8rem";
const anchoMinino = "2.2rem";
export class FiscalizacionDocumentosScreen extends connect(store)(LitElement) {
	constructor() {
		super();
		this.item = null;
		this.pdf = "";
	}
	get _tipo() {
		return this.shadowRoot.querySelector("#tipo");
	}
	get _observaciones() {
		return this.shadowRoot.querySelector("#observaciones");
	}
	get _comprobante() {
		return this.shadowRoot.querySelector("#comprobante");
	}
	willUpdate(changedProperties) {
		if (changedProperties.has("hidden")) {
			if (this.shadowRoot.getElementById("dialogo")) {
				if (!this.hidden) {
					this.shadowRoot.getElementById("dialogo").showModal()
				} else {
					this.shadowRoot.getElementById("dialogo").close()
				}
			}
		}

		if (this.shadowRoot.getElementById("dialogo")) {
			if (this.item) {
				//this._tipo.value= this.item.tipo
				this._observaciones.value = this.item.observaciones
				this._comprobante.value = this.item.comprobante
			} else {
				//this._tipo.value=""
				this._observaciones.value = ""
				this._comprobante.value = ""
			}
		}
	}
	static get styles() {
		return css`
			${dmdInput}
			${dmdSelect}
			${dmdButton}
			${dmdBuscar}

			:host {
				display:grid;
			}
			:host([hidden]) {
				display: none;
			}
			#dialogo{
				padding:0;
				border:0;
				border-radius: 0.4rem;
			}
			dialog::backdrop{
                background-color: rgba(0, 0, 0,.5);
				-webkit-backdrop-filter: blur(1px);
                backdrop-filter: blur(1px);
           }
			#div-cuerpo{
				display:grid;
				width: auto;
				height:auto;
				background-color: var(--formulario);
				font-size: var(--font-header-h1-menos-size);
				justify-content: center;
				align-content: flex-start;
				grid-gap:.2rem;
				padding: 1rem;
				box-sizing: border-box;
			}
			#div-titulo{
				justify-self: center;
				padding-bottom:1rem;
			}
			#div-botones{
				display: grid;
				grid-template-columns:min-content min-content ;
				padding-top:1rem;
				gap:.5rem;
				justify-content: right;
			}
		`;
	}
	render() {
		return html`
		<dialog id="dialogo">
			<!-- 
			<input id="documento" type="file" accept="image/*,.pdf" hidden @change=${this.setFile} />
			-->
			<input id="documento" type="file" accept=".pdf" hidden @change=${this.setFile} />
			<div id="div-cuerpo" >
				<div id="div-titulo" >Documentacion del Acta</div>
				<div id="selectTipo" class="dmd-select" helper>
						<label>Tipo de documentacion</label>
						<select id="tipo">
							${store.getState().tipoDocumentacion.all.entities ? store.getState().tipoDocumentacion.all.entities.map((item, index) => {
			return html`
                        	    <option value=${item.id}>${item.descripcion}</option>
                        	`}) : ""};
						</select>
						<div>Debe seleccinar una opcion</div>
						<span>Seleccione un opcion</span>
						${SVGS["INFO"]}
					</div>
					<div id="div-cuit" class="dmd-input" helper>
						<label>Observaciones</label>
						<input type="text" id="observaciones" autocomplete="off" placeholder="" value="" />
						<div>Debe cargar una observacion</div>
						<span>Observaciones del documento</span>
						${SVGS["INFO"]}
					</div>		
					<div class="dmd-buscar" helper ?hidden=${"delete,edit".indexOf(this.item) != -1}>
                        <img
                            @click="${this.subirDocumentoFile}"
                            tabindex="1"
                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgLTk2MCA5NjAgOTYwIiB3aWR0aD0iMjQiPjxwYXRoIGQ9Ik00NjAtODBxLTkyIDAtMTU2LTY0dC02NC0xNTZ2LTQyMHEwLTY2IDQ3LTExM3QxMTMtNDdxNjYgMCAxMTMgNDd0NDcgMTEzdjM4MHEwIDQyLTI5IDcxdC03MSAyOXEtNDIgMC03MS0yOXQtMjktNzF2LTM4MGg2MHYzODBxMCAxNyAxMS41IDI4LjVUNDYwLTMwMHExNyAwIDI4LjUtMTEuNVQ1MDAtMzQwdi0zODBxMC00Mi0yOS03MXQtNzEtMjlxLTQyIDAtNzEgMjl0LTI5IDcxdjQyMHEwIDY2IDQ3IDExM3QxMTMgNDdxNjYgMCAxMTMtNDd0NDctMTEzdi00MjBoNjB2NDIwcTAgOTItNjQgMTU2VDQ2MC04MFoiLz48L3N2Zz4="
                        />
                        <label>Seleccione un documento</label>
                        <input type="text" id="comprobante" @click="${this.subirDocumentoFile}" autocomplete="off" placeholder=${this.item == "add" ? "No hay archivo seleccionado" : "Seleccione un archivo"} value="" readonly />
                        <div>Debe cargar un documento</div>
                        <span>Cargar el archivo</span>
                        ${SVGS["INFO"]}
                    </div>						
					<div id="div-botones">
						<button  class="dmd-button" soloTexto @click="${this.cancelar}">CANCELAR</button>
						<button class="dmd-button" normal bordeRedondo @click="${this.aceptar}">ACEPTAR</button>
					</div>
				</div>

			</div>
			<iframe id="pdf" src=${this.pdf} ?hidden=${this.pdf == ""}></iframe>
		</dialog>

		`;
	}
	subirDocumentoFile() {
		this.shadowRoot.querySelector("#documento").click();
	}
	async setFile(e) {
		const file = e.currentTarget.files[0];
		//////////////////////
		let fileContent = await this.getFileContentAsync(file);
		fileContent = fileContent.split(",")[1];
		this.pdf = "data:application/pdf;base64," + fileContent;
		///////////////////////////////
		if (file === undefined) {
			return false;
		}
		if (file.size >= 3 * 1024 * 1024) {
			store.dispatch(showAlert("Error!", "Los Archivos deben ser menores a 3MB!"));
			return false;
		}
		//this.guardarImagen(file, "1");
		this.shadowRoot.getElementById("comprobante").value = file.name;
		//e.currentTarget.value = null;
		this.update();
	}
	async getFileContentAsync(file) {
		let result_base64 = await new Promise((resolve) => {
			let fileReader = new FileReader();
			fileReader.onload = (e) => resolve(fileReader.result);
			fileReader.readAsDataURL(file);
		});
		return result_base64;
	}
	aceptar() {
		let inicio = this.shadowRoot.getElementById("inicio").value
		let final = this.shadowRoot.getElementById("final").value
		let estado = this.shadowRoot.getElementById("estado").value
		let item = { desde: desde, hasta: hasta, estado, estado };
		this.hidden = true;
		store.dispatch(aceptar(item))
	}
	cancelar() {
		this.hidden = true;
		store.dispatch(cancelar())
	}
	stateChanged(state, name) {
		this.hidden = true;
	}

	static get properties() {
		return {
			item: {
				type: Object,
				reflect: true,
			},
			hidden: {
				type: Boolean,
				reflect: true,
			},
		};
	}
}
window.customElements.define("fiscalizacion-documentos-screen", FiscalizacionDocumentosScreen);
