/** @format */
import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers";
import { isInLayout } from "../../../redux/screens/screenLayouts";
import { SVGS } from "../../../../assets/icons/svgs";
import { showWarning, showConfirm } from "../../../redux/ui/actions";
import { dmdGridBase } from "../../componentes/grid/js/dmdGridBase";
import { dmdGrid } from "../../componentes/grid/css/dmdGrid";
import { dmdGridThemeNormal } from "../../componentes/grid/css/dmdGridThemeNormal";
import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { abmFicalizacionFiltro } from "./abmFicalizacionFiltro";
import { actaDetalleFiscalizacion } from "./DetalleFiscalizacion";
import { editFicalizacion01 } from "./editFicalizacion01";
import { addFicalizacionOco } from "./addFicalizacionOco";
import { editFicalizacionEstado } from "./editFicalizacionEstado";
import { editFicalizacionGiro } from "./editFiscalizacionGiro";
import { FicalizacionDocumentos } from "./FicalizacionDocumentos";
import { ObtenerLegajos } from "./ObtenerLegajos";
import { LegajoDatos } from "./historial/LegajoDatos";
import { exportarExcelOk } from "../../../redux/pageAbmFiscalizacion/actions";
import { HistorialDatos } from "./historial/HistorialDatos";
import { VerHistorial } from "./historial/VerHistorial";
import { Paginacion } from "./Paginacion";
import { AbrirLegajo } from "./Legajo/AbrirLegajo";
import { Footer } from "./Footer";
import { accionBloqueada } from "../../css/accionBloqueada.";
import { formatCase } from "../../../libs/funciones";
import { AntieconomicoHandler } from "./Antieconomico";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";
const FILTRO_ACEPTAR = "pageAbmFiscalizacionFiltro.aceptar.timeStamp";
const FILTRO_CANCELAR = "pageAbmFiscalizacionFiltro.cancelar.timeStamp";
const FILTRO_LIMPIAR = "pageAbmFiscalizacionFiltro.limpiar.timeStamp";
const EXPORT_EXCEL_OK = "pageAbmFiscalizacion.exportarExcelOk.timeStamp";
const TABLE = "referidos.timeStamp";
const TABLE_ERROR = "referidos.errorTimeStamp";

export class abmFiscalizacion extends dmdGridBase(connect(store, EXPORT_EXCEL_OK, FILTRO_ACEPTAR, FILTRO_CANCELAR, FILTRO_LIMPIAR, TABLE, TABLE_ERROR, MEDIA_CHANGE, SCREEN)(LitElement)) {

	constructor() {
		super();
		this.area = "body";
		this.current = "";
		this.dataSource = [];
		this.grid = [];
		this.item = null;
		this.dato = [];
		this.mostrarHistorial = false;
		this.paginaActual = 1;
		this.porPagina = 10;
		this.totalResultados = 0;
		this.selectedId = null;
	}
	firstUpdated() {
		super.firstUpdated();
		this.grid = [...this.dataSource];
		this.shadowRoot.getElementById("editFiscalizacionEstado")
			.addEventListener("estado-cambiado", e => this._actualizarFila(e.detail));
	}
	_actualizarFila(itemActualizado) {
		//buscamos en dataSource el indice de la fila 
		const index = this.dataSource.findIndex(x => x.id === itemActualizado.id);
		if (index !== -1) {
			this.grid = [
				...this.grid.slice(0, index),
				{ ...itemActualizado },
				...this.grid.slice(index + 1)
			];
		}
	}
	static get styles() {
		return css`
			${dmdGrid}
			${dmdGridThemeNormal}
			${dmdInput}
			${dmdButton}
			${accionBloqueada}
			:host {
				position: absolute;
				top:0;
				bottom:2rem;
				left: 0;
				right:0;
				background-color: var(--aplicacion);
				grid-gap: 1rem;
				justify-items: center;
				overflow-x: auto;

				--fila-par: var(--fondo);
				--fila-impar: var(--on-primario);
				--fila-seleccionada: var(--seleccionado)
			}		
			:host([hidden]) {
				display: none;
			}
			.dmd-grid {
				height: 100%;
				min-height: 100%;
				width: 100%;
				box-sizing: border-box;
				/* padding: 0.1rem; */
				position: relative;
			}
			.dmd-grid-datos-titulos,
			.dmd-grid-datos-registros {
				grid-template-columns: 1.5rem 7.5rem 3.8rem 7.5rem 14rem 6.5rem 7.5rem 6.5rem 9rem 7rem 8.5rem 7rem 7rem 7.5rem;
				border-bottom: 0;
				min-width: max-content;
			}
			.dmd-grid-datos-registro.acciones {
				display: flex;
				align-items: center;
				gap: 0.4rem;
				}
			.accion-login.disabled {
				opacity: 0.35;
				cursor:not-allowed;
				pointer-events:none;
				filter:grayscale(100%);
			}

			.dmd-grid-datos-registros:not([seleccionado]):nth-child(odd) {
			background-color: var(--fila-impar);
			}

			.dmd-grid-datos-registros:not([seleccionado]):nth-child(even) {
			background-color: var(--fila-par);
			}
					
		`;
	}
	render() {
		return html`
			<div class="dmd-grid dmd-grid-theme-normal">
				<div class="dmd-grid-velo" hidden></div>
			    <div class="dmd-grid-cabecera">
				<!-- 	<div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div>
					<label id="tituloGrilla">Fiscalizacion</label>
			 	<div class="dmd-grid-cabecera-find">
						<input class="dmd-grid-cabecera-find-input" hidden type="text" autocomplete="off" value="" />
						<buscar class="dmd-grid-cabecera-find-buscar">${SVGS["SEARCH"]}</buscar>
						<cerrar class="dmd-grid-cabecera-find-cerrar" hidden>${SVGS["CLOSE"]}</cerrar>
					</div>  -->
				</div>
				<div class="dmd-grid-cuerpo">
					<div class="dmd-grid-menu">
						<div @click=${this._menuAmpliarDmdGrid}>${SVGS["FLECHARIGTH"]}<label style="display:none"></label></div>
						<div view @click=${this.refrescar}>${SVGS["REFRESH"]}<label style="display:none">Refrescar</label></div>
						<div view @click=${this.add}>${SVGS["MAS"]}<label style="display:none">OCO</label></div>
                        <div view @click=${e => {
				//this._seleccionarRegistroDmdGrid({ currentTarget: { item } });
				e.stopPropagation();
				this._seleccionarFila(item);

				this.modificar();
			}}>${SVGS["FLAG"]}<label style="display:none">Estado</label>
					</div>
						<div view @click=${this.giro}>${SVGS["VERIFIED"]}<label style="display:none">Girar</label></div>
						<div view @click=${this.filtrar}>${SVGS["FILTER"]}<label style="display:none">Filtrar</label></div>
						<div view @click=${this.documentos}>${SVGS["ATTACH_FILE"]}<label style="display:none">Adjuntar</label></div>
						<div view @click=${this.detalle}>${SVGS["VER"]}<label style="display:none">Ver Legajo</label></div>
						<div view @click=${this.excel}>${SVGS["DOWNLOAD"]}<label style="display:none">Exportar</label></div>
					</div>
					<div class="dmd-grid-datos">
						<div class="dmd-grid-datos-titulos">
                            <input type="checkbox" @change=${this._toggleSeleccionados} .checked=${this._todosSeleccionados()} />
							<div .campo=${"acta"} class="dmd-grid-datos-titulo"><label>Acta de inspección</label></div>
							<div .campo=${"ieric"} class="dmd-grid-datos-titulo"><label>IERIC</label></div>
							<div .campo=${"cuit"} class="dmd-grid-datos-titulo"><label>CUIT</label></div>
							<div .campo=${"razonsocial"} class="dmd-grid-datos-titulo"><label>Razon Social</label></div>						
							<div .campo=${"ingreso"} class="dmd-grid-datos-titulo"><label>Fecha de Inicio</label></div>
							<div .campo=${"asignacion"} class="dmd-grid-datos-titulo"><label>Fecha Asignado</label></div>
							<div .campo=${"fin"} class="dmd-grid-datos-titulo"><label>Fecha de Fin</label></div>
							<div .campo=${"fiscalizacion"}  class="dmd-grid-datos-titulo"><label>Fecha de Fiscalización</label></div>
							<div .campo=${"estado"}  class="dmd-grid-datos-titulo"><label>Estado</label></div>
							<div .campo=${"fechaEstado"}  class="dmd-grid-datos-titulo"><label>Fecha de estado</label></div>
							<div .campo=${"girado_fecha"}  class="dmd-grid-datos-titulo"><label>Fecha de Girado</label></div>
							<div class="dmd-grid-datos-titulo"><label>Acciones</label>		 			
						 </div>							
						</div>
						${this.grid.map((item, index) => {
				return html`
								<div class="dmd-grid-datos-registros" .item=${item} .index=${index}   @click=${() => this._seleccionarFila(item)}>
									<div class="dmd-grid-datos-registro" style="text-align:center;">
									<input type="checkbox" 
											.checked=${item._checked || false} 
											@click=${e => e.stopPropagation()} 
											@change=${e => this._toggleSeleccionFila(e, item)} />
									</div>
									<div class="dmd-grid-datos-registro" style="text-align:center;">${item.actaDeObra}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center;">${item.nroieric}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.cuit}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left"> ${formatCase(item.razonSocial)}</div>
								    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaInicio != "" ? new Date(item.fechaInicio).toLocaleDateString("fr-FR") : ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaAsignacion != "" ? new Date(item.fechaAsignacion).toLocaleDateString("fr-FR") : ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaFin != "" ? new Date(item.fechaFin).toLocaleDateString("fr-FR") : ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaIngreso != "" ? new Date(item.fechaIngreso).toLocaleDateString("fr-FR") : ""}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.estadoDescripcion}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaUlitmoEstado}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaGiro}</div>
									<div class="dmd-grid-datos-registro acciones">
									<div view @click=${() => {
						this._seleccionarFila(item);
						this.modificar();
					}}>${SVGS["FLAG"]}<label style="display:none">Estado</label></div>
									<div view @click=${(e) => {
						this._seleccionarFila(item);
						this.giro();
					}}>${SVGS["VERIFIED"]}<label style="display:none">Girar</label></div>
									<div view 
                    @click=${e => {
						e.stopPropagation();
						this._seleccionarFila(item);
						this.detalle();
					}}>${SVGS["VER"]}<label style="display:none">Ver Detalle</label>
				</div>
				<div view @click=${(e) => {
						e.stopPropagation();
						this._seleccionarFila(item);
						this.historial();
					}}>
						${SVGS["EDIT"]}
						<label style="display:none">Historial</label>
					</div>

					<div view class="accion-login ${item.antieconomico ? 'disabled' : ''}"
					@click=${(e) => {
						e.stopPropagation();
						if (item.antieconomico) return;
						this._seleccionarFila(item);
						this.antieconomico();
					}}
					>
					${SVGS["LOGIN"]}
					<label style="display:none">Antieconomico</label>
	                </div>
			    </div>					
			    </div>				
				</div>					
				`;
			})}
	        <ver-paginacion
			.totalResultados=${this.dataSource.length}
			.paginaActual=${this.paginaActual}
			.porPagina=${this.porPagina}
			@page-change=${e => {
				this.paginaActual = e.detail.nuevaPagina;
				this._actualizarPaginado();
			}}
			></ver-paginacion>
					</div>
				</div>
			</div>
			<abm-ficalizacion-filtro hidden id="filtro"></abm-ficalizacion-filtro>
			<edit-ficalizacion-01 id="editFiscalizacion01"></edit-ficalizacion-01>
			<add-ficalizacion-oco id="addFiscalizacionOco"></add-ficalizacion-oco>
			<edit-ficalizacion-estado id="editFiscalizacionEstado"></edit-ficalizacion-estado>
			<edit-ficalizacion-giro id="editFiscalizacionGiro"></edit-ficalizacion-giro>
			<ficalizacion-documentos id="fiscalizacionDocumentos"></ficalizacion-documentos>
			<acta-detalle-fiscalizacion id="actaDetalleFisca"></acta-detalle-fiscalizacion>
			<obtener-legajos id="obtener-legajos"
				@legajos-obtenidos=${this._handleLegajosObtenidos}
				@error-legajos=${this._handleErrorLegajos}>
			</obtener-legajos>
			<ver-historial hidden id="VerHistorial"></ver-historial>
		    <abrir-legajo id="abrirLegajo"></abrir-legajo>
			<antieconomico-handler id="handlerAntieconomico" @antieconomico-update="${this._handleAntieconomicoUpdate}"></antieconomico-handler>
		`;
	}
	_toggleSeleccionFila(e, item) {
		item._checked = e.target.checked;
		this.requestUpdate();
	}
	_toggleSeleccionados(e) {
		const checked = e.target.checked;
		this.dataSource.forEach(item => item._checked = checked);
		this._actualizarPaginado();
	}
	_todosSeleccionados() {
		return this.dataSource.length > 0 && this.dataSource.every(item => item._checked);
	}

	antieconomico() {
		if (!this.item) {
			store.dispatch(showWarning("Error", "Debe seleccionar un registro", "fondoAmarillo", 4000));
			return;
		}

		const handler = this.shadowRoot.getElementById("handlerAntieconomico");
		if (!handler) return console.error("No se encontró el componente AntieconomicoHandler");

		handler.show(this.item.id);
		console.log("ID del legajo que se va a marcar:", this.item.id);

	}
	_handleAntieconomicoUpdate(e) {
		const legajoId = e.detail.legajoId;
		const index = this.dataSource.findIndex(x => x.id === legajoId);
		if (index !== -1) {
			this.dataSource[index].antieconomico = true;
			this._actualizarPaginado();
		}

	}
	_handleLegajosObtenidos(e) {
		console.log("Legajos recibidos:", e.detail.data);
		this.dataSource = e.detail.data;
		this.grid = [...this.dataSource.slice(0, 6)];
		this.totalResultados = this.dataSource.length;
		this.paginaActual = 1;
		//this._actualizarPaginado();
	}
	_handleErrorLegajos(e) {
		console.error(" Error al obtener legajos:", e.detail.error);
	}
	_seleccionarFila(item) {
		//guardamos el item seleccionado
		this.item = item;
		this.grid.forEach(row => row._selected = false);
		//marcamos el item seleccionado
		item._selected = true;

		this.__desmarcarSeleccionDmdGrid();
		this.updateComplete.then(() => {
			const filas = this.shadowRoot.querySelectorAll(".dmd-grid-datos-registros");
			filas.forEach(fila => {
				if (fila.item?.id === item.id) {
					fila.setAttribute("seleccionado", "");
				} else {
					fila.removeAttribute("seleccionado");
				}
			});
		});
	}
	_actualizarPaginado() {
		const inicio = (this.paginaActual - 1) * this.porPagina;
		const final = inicio + this.porPagina;
		this.grid = [...this.dataSource.slice(inicio, final)];
	}
	stateChanged(state, name) {
		if (name == SCREEN || name == MEDIA_CHANGE) {
			this.mediaSize = state.ui.media.size;
			this.hidden = true;
			this.current = state.screen.name;
			const haveBodyArea = isInLayout(state, this.area);
			const SeMuestraEnUnasDeEstasPantallas = "-abmFiscalizacion-".indexOf("-" + state.screen.name + "-") != -1;
			if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
				this.hidden = false;
				//if (!state.referidos.entities) {
				//	store.dispatch(getTable(state.usuarios.logueo.entities.id));
				//}
				if (!this.dataSource || this.dataSource.length === 0) {
					this.dataSource = this.dato;
					this.grid = [...this.dataSource];
				}
				//this.shadowRoot.getElementById("tituloGrilla").textContent =state.usuarios.logueo.entities.apellidoNombre + " " + state.referidos.entities.noVotaron + "/" + state.referidos.entities.total
				this.updateComplete.then(() => {
					//this._buscarDmdGrid();
				});
			}
		}
		if (name == TABLE) {
			this.dataSource = state.referidos.entities.referidos;
			this.shadowRoot.getElementById("tituloGrilla").textContent = state.usuarios.logueo.entities.apellidoNombre + " " + state.referidos.entities.noVotaron + "/" + state.referidos.entities.total
			this._buscarDmdGrid();
		}
		if (name == TABLE_ERROR) {
			store.dispatch(showWarning("Error", "No se pudo acceder a los datos, verifique su conexion", "fondoAmarillo", 4000));
		}
		if (name === FILTRO_ACEPTAR) {
			const dataFiltrada =
				state.pageAbmFiscalizacionFiltro?.aceptar?.item;
			if (!Array.isArray(dataFiltrada)) {
				return;
			}
			this.dataSource = [...dataFiltrada];
			this.paginaActual = 1;
			this._actualizarPaginado();
		}

		if (name === FILTRO_LIMPIAR) {
			console.log("Limpiar filtros");

			this.dataSource = [...this.dataOriginal];
			this.grid = [...this.dataOriginal];
			this.item = null;
			const obtener = this.shadowRoot.getElementById("obtener-legajos");
			if (obtener) {
				obtener.refresh();
			}

		}
		if (name == EXPORT_EXCEL_OK) {
			let csv = '';
			let headers = Object.keys(this.grid[0]);
			csv += headers.join(';') + '\n';
			this.grid.forEach(function (row) {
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
	cargarLegajos(filtroFecha) {
		if (filtroFecha) {
			this.filtroFecha = filtroFecha;
			this._filtrarPorFecha();
		}
		this.refrescar();
	}
	refrescar() {
		const ObtenerLegajos = this.shadowRoot.getElementById("obtener-legajos");
		if (ObtenerLegajos) {
			ObtenerLegajos.refresh();
		} else {
			console.error("no se pudo obtener legajos");
		}
	}
	excel() {
		if (this.grid.length > 1) {
			store.dispatch(showConfirm("Exportar a Excel", "Confirma la exportación de datos", exportarExcelOk(), null))
		} else {
			store.dispatch(showAlert("Exportacion", "No hay registros para exportar"));
		}
	}
	async detalle() {
		if (!this.item) {
			store.dispatch(showWarning("Validación", "Debe seleccionar una fila", "fondoAmarillo", 4000));
			return;
		}
		const componenteDetalle = this.shadowRoot.getElementById("actaDetalleFisca");
		if (!componenteDetalle) {
			console.error(" No se encontró el detallelFiscalizacion ");
			return;
		}
		const legajoConDatos = await LegajoDatos(this.item);
		console.log(" Legajo con datos completos:", legajoConDatos);
		//Pasamos al modal los datos completos
		componenteDetalle.data = legajoConDatos;
		componenteDetalle.showDetail();
	}
	documentos() {
		this.shadowRoot.getElementById("fiscalizacionDocumentos").hidden = false;
	}
	filtrar() {
		this.shadowRoot.getElementById("filtro").hidden = false;
	}
	modificar() {
		if (!this.item) {
			store.dispatch(showWarning("Validación", "Debe seleccionar una fila", "fondoAmarillo", 4000));
			return;
		}
		const componente = this.shadowRoot.getElementById("editFiscalizacionEstado");
		const obtener = this.shadowRoot.querySelector("obtener-legajos");
		componente.addEventListener("estado-cambiado", () => {
			obtener.refresh();
		}, { once: true });

		if (!componente || typeof componente !== "object") {
			console.warn("No se encontró el componente");
			return;
		}
		const estados = store.getState().estadosLegajos?.all?.entities ?? [];
		const estadoActual = estados.find(e => e.nombre === this.item.estadoDescripcion);
		const estadoId = estadoActual?.id ?? "";
		componente.data = {
			legajoId: this.item.id,
			estadoDescripcion: this.item.estadoDescripcion,
			estadoId: estadoId,
			actaDeObra: this.item.actaDeObra
		};
		componente.hidden = false;
	}
	giro() {
		if (!this.item) {
			store.dispatch(showWarning("Validación", "Debe seleccionar una fila", "fondoAmarillo", 4000));
			return;
		}
		const componente = this.shadowRoot.getElementById("editFiscalizacionGiro");
		if (!componente || typeof componente !== "object") {
			console.warn("No se encontró el componente ");
			return;
		}
		componente.data = {
			legajoId: this.item.id,
			idGiro: this.item.giroId,
			actaDeObra: this.item.actaDeObra
		};
		componente.hidden = false;
		this.requestUpdate();
	}
	historial() {
		if (!this.item) {
			store.dispatch(showWarning("Validación", "Debe seleccionar una fila", "fondoAmarillo", 4000));
			return;
		}
		const token = localStorage.getItem("token");
		const componenteHistorial = this.shadowRoot.getElementById("VerHistorial");
		if (!componenteHistorial) {
			console.error("No se encontró el componente VerHistorial");
			return;
		}
		componenteHistorial.open(this.item, token);
	}

	add() {
		this.shadowRoot.getElementById("addFiscalizacionOco").hidden = false;
	}
	editar() {
		if (this.item) {
			//store.dispatch(cargarObservaciones(this.item))
			//store.dispatch(goTo("consultaReferidosObservaciones"))
		} else {
			store.dispatch(showWarning("Error", "Debe seleccionar un registro", "fondoError", 4000));
		}
	}
	llamar() {
		if (this.item) {
			if (this.item.telefono) {
				//var cta = document.createElement('a');
				//cta.href = 'tel:' + this.item.telefono;
				//cta.appendChild(document.createTextNode(this.item.telefono));
				window.open('tel:' + this.item.telefono)
			} else {
				store.dispatch(showWarning("Error", "No tiene numero de telefono", "fondoError", 4000));
			}
		} else {
			store.dispatch(showWarning("Error", "No hay registros seleccionado", "fondoError", 4000));
		}
	}
	async cargarDatosLegajo(legajo) {
		const legajoConDatos = await LegajoDatos(legajo);
		console.log(" Legajo con datos:", legajoConDatos);
		actas.grid = actas.dataSource;
		actas.requestUpdate();
	}

	_filtrarGeneral(texto) {
		if (!texto) {
			this.grid = [...this.dataSource];
			return;
		}
		const t = texto.toLowerCase();
		this.grid = this.dataSource.filter(item =>
			Object.values(item).some(v =>
				v && v.toString().toLowerCase().includes(t)
			)
		);
	}

	async _filtrarPorFecha() {
		if (!this.filtroFecha || !this.filtroFecha.length) {
			this.grid = [...this.dataSource];
			return;
		}

		const filtro = this.filtroFecha[0];
		const fechaId = filtro.fechaId;
		const desde = filtro.FechaDesde;
		const hasta = filtro.FechaHasta;
		const url = `https://localhost:44372/v1/legajos/Filtrar?FechaId=${fechaId}&FechaDesde=${encodeURIComponent(desde)}&FechaHasta=${encodeURIComponent(hasta)}`;

		try {
			const response = await fetch(url, {
				method: "GET",
				headers: {
					"Content-Type": "application/json",
					"Authorization": `Bearer ${localStorage.getItem("token")}`
				}
			});

			if (!response.ok) {
				throw new Error("Error al consultar la API: " + response.status);
			}

			const datosFiltrados = await response.json();
			console.log("Datos filtrados recibidos del servidor:", datosFiltrados);

			// Actualizamos el datasource y la grilla
			this.dataSource = datosFiltrados;
			this.grid = [...this.dataSource.slice(0, this.porPagina)];
			this.paginaActual = 1;

		} catch (error) {
			console.error("Error al filtrar por fecha:", error);
		}
	}
	willUpdate(changed) {
		if (changed.has("searchText")) {
			this._filtrarGeneral(this.searchText);
		}
	}
	_itemSeleccionado(e) {
		this.item = e.currentTarget.item;
	}
	static get properties() {
		return {

			data: {
				type: Array
			},
			dataSource: {
				type: Array, state: true
			},
			grid: {
				type: Array, state: true,
			},
			mediaSize: {
				type: String, reflect: true, attribute: "media-size",
			},
			layout: {
				type: String, reflect: true,
			},
			hidden: {
				type: Boolean, reflect: true,
			},
			area: {
				type: String,
			},
			current: {
				type: String, reflect: true,
			},
			searchText: { type: String },
			filtroFecha: { type: Array },
			paginaActual: { type: Number, state: true },
			porPagina: { type: Number, state: true },
			totalResultados: { type: Number, state: true },
			antieconomico: { Boolean }
		};
	}
}
window.customElements.define("abm-fiscalizacion", abmFiscalizacion);
