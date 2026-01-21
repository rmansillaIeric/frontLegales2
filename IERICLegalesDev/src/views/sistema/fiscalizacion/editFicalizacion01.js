/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";

import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";

import { aceptar,cancelar } from "../../../redux/pageAbmFiscalizacionFiltro/actions";

const anchoMaxino = "8rem";
const anchoMinino = "2.2rem";
export class editFicalizacion01 extends connect(store)(LitElement) {
	constructor() {
		super();
		this.mostrar=false;
	}
	willUpdate(changedProperties) {
		if (changedProperties.has("hidden")) {
			if(this.shadowRoot.getElementById("dialogo")){
				if(!this.hidden ){
					this.shadowRoot.getElementById("dialogo").showModal()
				}else{
					this.shadowRoot.getElementById("dialogo").close()
				}
			}
		}
	}
	static get styles() {
		return css`
			${dmdInput}
			${dmdSelect}
			${dmdButton}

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
				padding:.5rem;
				box-sizing: border-box;
			}
			#div-titulo{
				justify-self: center;
			}
			#div-asignacion{
				width:9rem;
				padding-left: 1.1rem;
			}
			#div-fechas{
				display: grid;
				padding:.5rem 1rem;
				box-sizing: border-box;
				border: 2px solid var(--on-aplicacion-separador);
				font-size: var(--font-bajada-size);
				grid-gap:.2rem;
				border-radius: 0.4rem;
			}
			#div-fechas-titulo{
				font-size: var(--font-bajada-size);
				font-weight:700;
			}
			#div-fechas-imputs{
				display: grid;
				grid-template-columns:50% 50%;
				gap:.5rem;
			}
			#div-fechas-comentarios{
				box-sizing: border-box;
				padding-top:.2rem;
				font-size: var(--font-bajada-size);
			}
			#div-botones{
				display: grid;
				grid-template-columns:min-content min-content ;
				gap:.5rem;
				justify-content: right;
				padding-right:.8rem;
			}
		`;
	}
	render() {
		return html`
		<dialog id="dialogo">
			<div id="div-cuerpo" >
				<div id="div-titulo" >Modifcar datos</div>
				<div id="div-asignacion" class="dmd-input" helper>
					<label>Asignacion</label>
					<input type="date" id="asignacion" autocomplete="off" placeholder="01/12/2023" value="" />
					<div>Debe cargar la fecha</div>
					<span>Fecha de inicio</span>
					${SVGS["INFO"]}
				</div>				
				<div id="div-fechas" >
					<div id="div-fechas-titulo">Inicio y fin de la fiscalizacion</div>
					<div id="div-fechas-imputs">
						<div class="dmd-input" helper>
							<label>Inicio</label>
							<input type="date" id="inicio" autocomplete="off" placeholder="01/12/2023" value="" />
							<div>Debe cargar la fecha</div>
							<span>Fecha de inicio</span>
							${SVGS["INFO"]}
						</div>
						<div class="dmd-input" helper>
							<label>Final</label>
							<input type="date" id="final" autocomplete="off" placeholder="01/12/2023" value="" />
							<div>Debe cargar la fecha</div>
							<span>Fecha final</span>
							${SVGS["INFO"]}
						</div>
					</div>
				</div>
				<div id="div-fechas" >
					<div id="div-fechas-titulo">Estado de la fiscalizacion</div>
					<div id="div-fechas-imputs">
						<div class="dmd-input" helper>
							<label>Fiscalizacion</label>
							<input type="date" id="iniciofecha" autocomplete="off" placeholder="01/12/2023" value="" />
							<div>Debe cargar la fecha</div>
							<span>Fecha de inicio</span>
							${SVGS["INFO"]}
						</div>
							
						<div id="selectOpcion" class="dmd-select" helper>
							<label>Estado</label>
							<select id="estado">
								${store.getState().estados.all.entities ? store.getState().estados.all.entities.map((item, index) => {
            						return html`
                   		  	    	<option value=${item.id}>${item.descripcion}</option>
                        		`}) : ""  };
							</select>
							<div>Debe seleccinar una opcion</div>
							<span>Seleccione un estado</span>
							${SVGS["INFO"]}
						</div>
					</div>
				</div>

				<div id="div-botones">
					<button  class="dmd-button" soloTexto @click="${this.cancelar}">CANCELAR</button>
					<button class="dmd-button" normal bordeRedondo @click="${this.aceptar}">ACEPTAR</button>
				</div>

			</div>
		</dialog>

		`;
	}
	aceptar(){
		let inicio= this.shadowRoot.getElementById("inicio").value
		let final= this.shadowRoot.getElementById("final").value
		let estado= this.shadowRoot.getElementById("estado").value
		let item={desde:desde,hasta:hasta,estado,estado};
		this.hidden=true;
		store.dispatch(aceptar(item))
	}
	cancelar(){
		this.hidden=true;
		store.dispatch(cancelar())
	}
	stateChanged(state, name) {
		this.hidden=true;
	}

	static get properties() {
		return {
			mostrar: {
				type: Boolean,
				reflect: true,
			},
			hidden: {
				type: Boolean,
				reflect: true,
			},
		};
	}
}
window.customElements.define("edit-ficalizacion-01", editFicalizacion01);
