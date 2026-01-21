/** @format */
import { html, LitElement, css } from "lit";
import { store } from "../../../../redux/store";
import { connect } from "@brunomon/helpers";
import { isInLayout } from "../../../../redux/screens/screenLayouts";
import { SVGS } from "../../../../../assets/icons/svgs";
import { showWarning,showConfirm } from "../../../../redux/ui/actions";

import { dmdGridBase } from "../../../componentes/grid/js/dmdGridBase" ;
import { dmdGrid } from "../../../componentes/grid/css/dmdGrid";
import { dmdGridThemeNormal } from "../../../componentes/grid/css/dmdGridThemeNormal";
import { dmdButton } from "../../../css/dmdButton";
import { dmdInput } from "../../../css/dmdInput";

import { exportarExcelOk } from "../../../../redux/pageAbmFiscalizacion/actions";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";

const FILTRO_ACEPTAR = "pageAbmFiscalizacionFiltro.aceptar.timeStamp";
const FILTRO_CANCELAR = "pageAbmFiscalizacionFiltro.cancelar.timeStamp";

const EXPORT_EXCEL_OK = "pageAbmFiscalizacion.exportarExcelOk.timeStamp";

const TABLE = "referidos.timeStamp";
const TABLE_ERROR = "referidos.errorTimeStamp";


export class abmSumarios extends dmdGridBase(connect(store,EXPORT_EXCEL_OK,FILTRO_ACEPTAR,FILTRO_CANCELAR,TABLE, TABLE_ERROR, MEDIA_CHANGE, SCREEN)(LitElement)) {
	constructor() {
		super();
		this.area = "body";
		this.current = "";
		this.hidden = true;
		this.dataSource = [];
		this.grid = [];
		this.item = null;
		this.dato=[
			{id:1, sumario: 1, ieric:5245,cuit:27929584712,razonsocial:"HECTOR MAN",arancel:"102.2",ingreso:"12/03/2024",inicio:"12/03/2024",instruccion:"12/03/2024",estado:"INICIADO",ubicacion:"Legales",usuario:"Jose"},
			{id:2, sumario: 2, ieric:5245,cuit:27929584712,razonsocial:"HECTOR MAN",arancel:"102.2",ingreso:"12/03/2024",inicio:"12/03/2024",instruccion:"12/03/2024",estado:"INICIADO",ubicacion:"Legales",usuario:"Pepe"},
			{id:3, sumario: 3, ieric:5245,cuit:27929584712,razonsocial:"HECTOR MAN",arancel:"102.2",ingreso:"12/03/2024",inicio:"12/03/2024",instruccion:"12/03/2024",estado:"INICIADO",ubicacion:"Legales",usuario:"Jose"},
			{id:4, sumario: 4, ieric:5245,cuit:27929584712,razonsocial:"HECTOR MAN",arancel:"102.2",ingreso:"12/03/2024",inicio:"12/03/2024",instruccion:"12/03/2024",estado:"INICIADO",ubicacion:"Legales",usuario:"Jose"},
			{id:5, sumario: 5, ieric:5245,cuit:27929584712,razonsocial:"HECTOR MAN",arancel:"102.2",ingreso:"12/03/2024",inicio:"12/03/2024",instruccion:"12/03/2024",estado:"INICIADO",ubicacion:"Legales",usuario:"Jose"},

		]
	}
/* 	firstUpdated() {
		super.firstUpdated();
		this.grid = this.dataSource;
	} */
	static get styles() {
		return css`
			${dmdGrid}
			${dmdGridThemeNormal}
			${dmdInput}
			${dmdButton}
			:host {
				display: grid;
				position: absolute;
				top:0;
				bottom:2rem;
				left: 0;
				right:0;
				background-color: var(--aplicacion);
				grid-gap: 1rem;
				justify-items: center;
			}

			:host([hidden]) {
				display: none;
			}
			.dmd-grid {
				height: 100%;
				min-height: 100%;
				width: 100%;
				box-sizing: border-box;
				padding: 0.1rem;
			}
			.dmd-grid-datos-titulos,
			.dmd-grid-datos-registros {
				grid-template-columns: 4.2rem 3.8rem 5rem 9rem 5.5rem 5rem 5.5rem 6rem 8rem 7rem 5rem;
				border-bottom: 0;
			}
			
		`;
	}
	render() {
		return html`
			<div class="dmd-grid dmd-grid-theme-normal">
				<div class="dmd-grid-velo" hidden></div>
				<div class="dmd-grid-cabecera">
					<div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div>
					<label id="tituloGrilla">Acta de fiscalizacion</label>
					<div class="dmd-grid-cabecera-find">
						<input class="dmd-grid-cabecera-find-input" hidden type="text" autocomplete="off" value="" />
						<buscar class="dmd-grid-cabecera-find-buscar">${SVGS["SEARCH"]}</buscar>
						<cerrar class="dmd-grid-cabecera-find-cerrar" hidden>${SVGS["CLOSE"]}</cerrar>
					</div>
				</div>

				<div class="dmd-grid-cuerpo">
					<div class="dmd-grid-menu">
						<div @click=${this._menuAmpliarDmdGrid}>${SVGS["FLECHARIGTH"]}<label style="display:none"></label></div>
						<div view @click=${this.refrescar}>${SVGS["REFRESH"]}<label style="display:none">Refrescar</label></div>
						<div view @click=${this.add}>${SVGS["MAS"]}<label style="display:none">OCO</label></div>
						<div view @click=${this.modificar}>${SVGS["FLAG"]}<label style="display:none">Estado</label></div>
						<div view @click=${this.giro}>${SVGS["VERIFIED"]}<label style="display:none">Girar</label></div>
						<div view @click=${this.filtrar}>${SVGS["FILTER"]}<label style="display:none">Filtrar</label></div>
						<div view @click=${this.documentos}>${SVGS["ATTACH_FILE"]}<label style="display:none">Adjuntar</label></div>
						<div view @click=${this.detalle}>${SVGS["VER"]}<label style="display:none">Ver sumario</label></div>
						<div view @click=${this.excel}>${SVGS["DOWNLOAD"]}<label style="display:none">Eportar</label></div>
					</div>
					<div class="dmd-grid-datos">
						<div class="dmd-grid-datos-titulos">
							<div .campo=${"sumario"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Sumario</label></div>
							<div .campo=${"ieric"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>IERIC</label></div>
							<div .campo=${"cuit"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>CUIT</label></div>
							<div .campo=${"razonsocial"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Razon Social</label></div>
							<div .campo=${"arancel"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Arancel</label></div>
							<div .campo=${"ingreso"}  dmd-grid-orden class="dmd-grid-datos-titulo"><label>Ingreso</label></div>
							<div .campo=${"inicio"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Inicio</label></div>
							<div .campo=${"instruccion"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Instruccion</label></div>
							<div .campo=${"estado"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Estado</label></div>
							<div .campo=${"ubicacion"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Ubicacion</label></div>
							<div .campo=${"usuario"} dmd-grid-orden class="dmd-grid-datos-titulo"><label>Usuario</label></div>
						</div>
						${this.grid.map((item, index) => {
							return html`
								<div class="dmd-grid-datos-registros" .item=${item} .index=${index} @click=${this._seleccionarRegistroDmdGrid}>
									<div class="dmd-grid-datos-registro" style="text-align:right;">${item.sumario}</div>
									<div class="dmd-grid-datos-registro" style="text-align:right;">${item.ieric}</div>
									<div class="dmd-grid-datos-registro" style="text-align:right">${item.cuit}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.razonsocial}</div>
									<div class="dmd-grid-datos-registro" style="text-align:right">${item.arancel}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.ingreso!="" ? new Date(item.ingreso).toLocaleDateString("fr-FR"): ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:right">${item.inicio!="" ? new Date(item.inicio).toLocaleDateString("fr-FR"): ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:right">${item.instruccion!="" ? new Date(item.instruccion).toLocaleDateString("fr-FR"): ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.estado}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.ubicacion}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.usuario}</div>
								</div>
							`;
						})}
					</div>
				</div>
			</div>
		`;
	}
	_seleccionarRegistroDmdGrid(e){
		//store.dispatch(showWarning("FILTRO", "Se aplica el filtro Hernan", "fondoAmarillo", 4000));

	}
	stateChanged(state, name) {
		if (name == SCREEN || name == MEDIA_CHANGE) {
			this.mediaSize = state.ui.media.size;
			this.hidden = true;
			this.current = state.screen.name;
			const haveBodyArea = isInLayout(state, this.area);
			const SeMuestraEnUnasDeEstasPantallas = "-abmSumarios-".indexOf("-" + state.screen.name + "-") != -1;
			if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
				
				this.hidden = false;
				//if (!state.referidos.entities) {
				//	store.dispatch(getTable(state.usuarios.logueo.entities.id));
				//}
				this.dataSource = this.dato;
				//this.shadowRoot.getElementById("tituloGrilla").textContent =state.usuarios.logueo.entities.apellidoNombre + " " + state.referidos.entities.noVotaron + "/" + state.referidos.entities.total
				this.update();
				this._buscarDmdGrid();
			}
		}
		if (name == TABLE) {
			this.dataSource = state.referidos.entities.referidos;
			this.shadowRoot.getElementById("tituloGrilla").textContent =state.usuarios.logueo.entities.apellidoNombre + " " + state.referidos.entities.noVotaron + "/" + state.referidos.entities.total
			this._buscarDmdGrid();
		}
		if (name == TABLE_ERROR) {
			store.dispatch(showWarning("Error", "No se pudo acceder a los datos, verifique su conexion", "fondoAmarillo", 4000));
		}
		/* if (name == FILTRO_ACEPTAR) {
			store.dispatch(showWarning("FILTRO", "Se aplica el filtro Hernan", "fondoAmarillo", 4000));
		} */
		if (name == FILTRO_CANCELAR) {
			//store.dispatch(showWarning("FILTRO", "Se cancela el filtro", "fondoAmarillo", 4000));
		}
		if (name == EXPORT_EXCEL_OK) {
			let csv = '';
			// Get the headers
			let headers = Object.keys(this.grid[0]);
			csv += headers.join(';') + '\n';
			// Add the data
			this.grid.forEach(function(row) {
				let data = headers.map(header => row[header]).join(';');
				csv += data + '\n';
			});
			let hiddenElement = document.createElement('a');  
			hiddenElement.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);  
			hiddenElement.target = '_blank';  
			hiddenElement.download = 'Fiscalizacion.csv';  
			hiddenElement.click(); 

		}

	}
	refrescar() {
	}
	excel() {
		if(this.grid.length>1){
			store.dispatch(showConfirm("Exportar a Excel", "Confirma la exportación de datos",exportarExcelOk(),null))
		}else{
			store.dispatch(showAlert("Exportacion", "No hay registros para exportar"));
		}
	}
	detalle() {
		this.shadowRoot.getElementById("actaDetalleFisca").hidden=false;
	}
	documentos() {
		this.shadowRoot.getElementById("fiscalizacionDocumentos").hidden=false;
	}
	filtrar(){
		this.shadowRoot.getElementById("filtro").hidden=false;
	}
	modificar(){
		this.shadowRoot.getElementById("editFiscalizacionEstado").hidden=false;
	}
	giro(){
		this.shadowRoot.getElementById("editFiscalizacionGiro").hidden=false;
	}
	add(){
		this.shadowRoot.getElementById("addFiscalizacionOco").hidden=false;
	}
	editar(){
		if (this.item){
			//store.dispatch(cargarObservaciones(this.item))
			//store.dispatch(goTo("consultaReferidosObservaciones"))
		}else{
			store.dispatch(showWarning("Error", "Debe seleccionar un registro", "fondoError", 4000));
		}
	}
	llamar(){
		if (this.item){
			if(this.item.telefono){
				//var cta = document.createElement('a');
				//cta.href = 'tel:' + this.item.telefono;
				//cta.appendChild(document.createTextNode(this.item.telefono));
				window.open('tel:' + this.item.telefono)
			}else{
				store.dispatch(showWarning("Error", "No tiene numero de telefono", "fondoError", 4000));
			}
		}else{
			store.dispatch(showWarning("Error", "No hay registros seleccionado", "fondoError", 4000));
		}

	}
	_itemSeleccionado(e) {
		this.item = e.currentTarget.item;
	}
	static get properties() {
		return {
			grid: {
				type: Object,
				state: true,
			},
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
window.customElements.define("abm-sumarios", abmSumarios);
