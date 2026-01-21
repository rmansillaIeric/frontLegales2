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
export class addFicalizacionOco extends connect(store)(LitElement) {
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
				grid-template-columns: 1fr 1fr;
				background-color: var(--formulario);
				font-size: var(--font-header-h1-menos-size);
				justify-content: center;
				align-content: flex-start;
				grid-gap:.1rem;
				padding:.5rem;
				box-sizing: border-box;
			}
			#div-titulo{
				font-size: var(--font-header-h1-menos-size);
				font-weight:600;
				justify-self: center;
				grid-column-start:1;
				grid-column-end:3;
			}
			#div-acta{
				width:9rem;
			}
			#div-ieric{
				width:9rem;
			}
			#div-cuit{
				width:9rem;
			}
			#div-razon{
				width:12rem;
			}
			#div-asignacion{
				width:9rem;
			}
			#div-realizacion{
				width:9rem;
			}
			#div-final{
				width:9rem;
			}
			#div-fiscalizacion{
				width:9rem;
			}
			#div-estado{
				width:12rem;
			}
			#div-representacion{
				width:12rem;
			}
			#div-botones{
				display: grid;
				grid-template-columns:min-content min-content ;
				gap:.5rem;
				justify-content: right;
				grid-column-start:1;
				grid-column-end:3;
				padding-right:.8rem;
			}
		`;
	}
	render() {
		return html`
		<dialog id="dialogo">
			<div id="div-cuerpo" >
				<div id="div-titulo" >Nueva acta OCO</div>
				<div id="div-acta" class="dmd-input" helper>
					<label>Acta OCO</label>
					<input type="number" id="acta" autocomplete="off" placeholder="4568" value="" />
					<div>Debe numero de acta OCO</div>
					<span>Numero de Acta OCO</span>
					${SVGS["INFO"]}
				</div>	
				<div id="div-ieric" class="dmd-input" helper>
					<label>IERIC</label>
					<input type="number" id="ieric" autocomplete="off" placeholder="1234" value="" />
					<div>Debe cargar el numero de IERIC</div>
					<span>Numereo de IERIC</span>
					${SVGS["INFO"]}
				</div>	
				<div id="div-cuit" class="dmd-input" helper>
					<label>CUIT</label>
					<input type="number" id="cuit" autocomplete="off" placeholder="23547896120" value="" />
					<div>Debe cargar el numero de CUIT</div>
					<span>Numereo de CUIT</span>
					${SVGS["INFO"]}
				</div>	
				<div id="div-razon" class="dmd-input" helper>
					<label>Razon Social</label>
					<input type="text" id="razon" autocomplete="off" placeholder="Construcciones S.A." value="" />
					<div>Debe cargar la razon social</div>
					<span>Nombre de la empresa</span>
					${SVGS["INFO"]}
				</div>	
				<div id="div-realizacion" class="dmd-input" helper>
					<label>Realizacion</label>
					<input type="date" id="realizacion" autocomplete="off" placeholder="01/12/2023" value="" />
					<div>Debe cargar la fecha</div>
					<span>Fecha de inicio</span>
					${SVGS["INFO"]}
				</div>
				<div id="div-fiscalizacion" class="dmd-input" helper>
					<label>Fiscalizacion</label>
					<input type="date" id="fiscalizacion" autocomplete="off" placeholder="01/12/2023" value="" />
					<div>Debe cargar la fecha</div>
					<span>Fecha de fiscalizacion</span>
					${SVGS["INFO"]}
				</div>
				<div id="div-representacion" class="dmd-select" helper>
					<label>Representacion</label>
					<select id="representacion">
						<option value="P" selected>Cordoba</option>
						<option value="C">Bahia Blanca</option>
						<option value="D">San Isidro</option>
						<option value="R">Tucuman</option>
					</select>
					<div>Debe seleccinar una opcion</div>
					<span>Seleccione una representacion</span>
					${SVGS["INFO"]}
				</div>
				<div></div>			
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
window.customElements.define("add-ficalizacion-oco", addFicalizacionOco);
