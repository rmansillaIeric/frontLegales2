/** @format */
import { html, LitElement, css } from "lit";
import { store } from "../../../../redux/store";
import { connect } from "@brunomon/helpers";
import { isInLayout } from "../../../../redux/screens/screenLayouts";
import { SVGS } from "../../../../../assets/icons/svgs";
import { showWarning, showConfirm } from "../../../../redux/ui/actions";
import { dmdGridBase } from "../../../componentes/grid/js/dmdGridBase";
import { dmdGrid } from "../../../componentes/grid/css/dmdGrid";
import { dmdGridThemeNormal } from "../../../componentes/grid/css/dmdGridThemeNormal";
import { dmdButton } from "../../../css/dmdButton";
import { dmdInput } from "../../../css/dmdInput";
import { abmFicalizacionFiltro } from ".././abmFicalizacionFiltro";
import { actaDetalleFiscalizacion } from ".././DetalleFiscalizacion";
import { editFicalizacion01 } from ".././editFicalizacion01";
import { addFicalizacionOco } from ".././addFicalizacionOco";
import { editFicalizacionEstado } from ".././editFicalizacionEstado";
import { FicalizacionDocumentos } from ".././FicalizacionDocumentos";
import { VerLegajos } from "../VerLegajos";
import { LegajoDatos } from ".././historial/LegajoDatos";
import { exportarExcelOk } from "../../../../redux/pageAbmFiscalizacion/actions";
import { HistorialDatos } from ".././historial/HistorialDatos";
import { VerHistorial } from ".././historial/VerHistorial";
import { formatCase } from "../../../../libs/funciones"; 

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";
const FILTRO_ACEPTAR = "pageAbmFiscalizacionFiltro.aceptar.timeStamp";
const FILTRO_CANCELAR = "pageAbmFiscalizacionFiltro.cancelar.timeStamp";
const EXPORT_EXCEL_OK = "pageAbmFiscalizacion.exportarExcelOk.timeStamp";
const TABLE = "referidos.timeStamp";
const TABLE_ERROR = "referidos.errorTimeStamp";


export class verFiscalizacion extends dmdGridBase(connect(store, EXPORT_EXCEL_OK, FILTRO_ACEPTAR, FILTRO_CANCELAR, TABLE, TABLE_ERROR, MEDIA_CHANGE, SCREEN)(LitElement)) {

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
		this.porPagina = 6;
		this.totalResultados = 0;
    }
    firstUpdated() {
        super.firstUpdated();
        //this.grid = [...this.dataSource];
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
            :host {
                /* display: grid; */
                position: absolute;
                top:0;
                bottom:2rem;
                left: 0;
                right:0;
                background-color: var(--aplicacion);
                grid-gap: 1rem;
                justify-items: center;

                --fila-par: var(--fondo);
				--fila-impar: var(--on-primario);
				--fila-seleccionada: var(--seleccionado)
            }

         /*    :host([hidden]) {
                display: none;
            } */
            .dmd-grid {
                height: 100%;
                min-height: 100%;
                width: 100%;
                box-sizing: border-box;
                /* padding: 0.1rem; */
            }
            .dmd-grid-datos-titulos,
            .dmd-grid-datos-registros {
                grid-template-columns: 7.5rem 3.8rem 7.5rem 14rem 6.5rem 7.5rem 6.5rem 8.5rem 7rem 8.5rem 7rem 7rem 7rem;
                border-bottom: 0;
            }

            .dmd-grid-datos-registro.acciones {
            display: flex;
            align-items: center;
            gap: 0.4rem;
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
               <!--  <div class="dmd-grid-cabecera">
                	<div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div>
                    <label id="tituloGrilla">Fiscalizacion</label>
                <div class="dmd-grid-cabecera-find">
                        <input class="dmd-grid-cabecera-find-input" hidden type="text" autocomplete="off" value="" />
                        <buscar class="dmd-grid-cabecera-find-buscar">${SVGS["SEARCH"]}</buscar>
                        <cerrar class="dmd-grid-cabecera-find-cerrar" hidden>${SVGS["CLOSE"]}</cerrar>
                    </div>  
                </div> -->
                <div class="dmd-grid-cuerpo">
                    <div class="dmd-grid-menu">
                        <div @click=${this._menuAmpliarDmdGrid}>${SVGS["FLECHARIGTH"]}<label style="display:none"></label></div>
                        <div view @click=${this.refrescar}>${SVGS["REFRESH"]}<label style="display:none">Refrescar</label></div>
                        <div view @click=${this.add}>${SVGS["MAS"]}<label style="display:none">OCO</label></div>
                        <div view @click=${e => {
                this._seleccionarRegistroDmdGrid({ currentTarget: { item } });
                this.modificar(this.item);
            }}>${SVGS["FLAG"]}
                    </div>
                        <div view @click=${this.giro}>${SVGS["VERIFIED"]}<label style="display:none">Girar</label></div>
                        <div view @click=${this.filtrar}>${SVGS["FILTER"]}<label style="display:none">Filtrar</label></div>
                        <div view @click=${this.documentos}>${SVGS["ATTACH_FILE"]}<label style="display:none">Adjuntar</label></div>
                        <div view @click=${this.detalle}>${SVGS["VER"]}<label style="display:none">Ver Legajo</label></div>
                        <div view @click=${this.excel}>${SVGS["DOWNLOAD"]}<label style="display:none">Exportar</label></div>
                    </div>
                    <div class="dmd-grid-datos">
                        <div class="dmd-grid-datos-titulos">
                            <div .campo=${"acta"} class="dmd-grid-datos-titulo"><label>Acta de inspección</label></div>
                            <div .campo=${"ieric"} class="dmd-grid-datos-titulo"><label>IERIC</label></div>
                            <div .campo=${"cuit"} class="dmd-grid-datos-titulo"><label>CUIT</label></div>
                            <div .campo=${"razonsocial"} class="dmd-grid-datos-titulo"><label>Razon Social</label></div>
                            <div .campo=${"asignacion"} class="dmd-grid-datos-titulo"><label>Fecha Asignado</label></div>
                            <div .campo=${"fin"} class="dmd-grid-datos-titulo"><label>Fecha de Fin</label></div>
                            <div .campo=${"ingreso"} class="dmd-grid-datos-titulo"><label>Fecha de Inicio</label></div>
                            <div .campo=${"fiscalizacion"}  class="dmd-grid-datos-titulo"><label>Fecha de Fiscalización</label></div>
                            <div .campo=${"estado"}  class="dmd-grid-datos-titulo"><label>Estado</label></div>
                            <div .campo=${"fechaEstado"}  class="dmd-grid-datos-titulo"><label>Fecha de estado</label></div>
                            <div .campo=${"girado_fecha"}  class="dmd-grid-datos-titulo"><label>Fecha de Girado</label></div>
                            <div class="dmd-grid-datos-titulo"><label>Acciones</label>					
                        </div>							
                        </div>
                        ${this.grid.map((item, index) => {
                return html`
                                <div class="dmd-grid-datos-registros" .item=${item} .index=${index} @click=${this._seleccionarRegistroDmdGrid}>
                                    <div class="dmd-grid-datos-registro" style="text-align:center;">${item.actaDeObra}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center;">${item.nroieric}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.cuit}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:left">${formatCase(item.razonSocial)}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaAsignacion != "" ? new Date(item.fechaAsignacion).toLocaleDateString("fr-FR") : ""}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaFin != "" ? new Date(item.fechaFin).toLocaleDateString("fr-FR") : ""}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaInicio != "" ? new Date(item.fechaInicio).toLocaleDateString("fr-FR") : ""}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaIngreso != "" ? new Date(item.fechaIngreso).toLocaleDateString("fr-FR") : ""}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.estadoDescripcion}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaUlitmoEstado}</div>
                                    <div class="dmd-grid-datos-registro" style="text-align:center">${item.fechaGiro}</div>
                                    <div class="dmd-grid-datos-registro acciones">                                
                                    <div view 
                                @click=${e => {
                        e.stopPropagation();
                        this._seleccionarFila(item);
                        this.detalle();
                    }}>${SVGS["VER"]}<label style="display:none">Ver Detalle</label>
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
            <ficalizacion-documentos id="fiscalizacionDocumentos"></ficalizacion-documentos>
            <acta-detalle-fiscalizacion id="actaDetalleFisca"></acta-detalle-fiscalizacion>
            <ver-legajos
                @legajos-obtenidos=${this._handleLegajosObtenidos}
                @error-legajos=${this._handleErrorLegajos}>
            </ver-legajos>
            <ver-historial hidden id="VerHistorial"></ver-historial>

        `;
    }

    _handleLegajosObtenidos(e) {
        //console.log(" Legajos recibidos:", e.detail.data);
        this.dataSource = e.detail.data;
        this.grid = [...this.dataSource.slice(0, 6)];
        //this.requestUpdate('grid', this.grid);
    }
    _handleErrorLegajos(e) {
        console.error(" Error al obtener legajos:", e.detail.error);
    }
    _seleccionarRegistroDmdGrid(e) {
        const registro = e.currentTarget.item;
        this.item = registro;
        this.grid.forEach(row => row._selected = false);
        registro._selected = true;

        this.dispatchEvent(
            new CustomEvent("acta-seleccionada", {
                detail: { acta: this.item },
                bubbles: true,
                composed: true,
            })
        );
    }
	_seleccionarFila(item) {
		this.item = item;
		this.grid.forEach(row => row._selected = false);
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
            //this.hidden = true;
            this.current = state.screen.name;
            const haveBodyArea = isInLayout(state, this.area);
            const SeMuestraEnUnasDeEstasPantallas = "-verFiscalizacion-".indexOf("-" + state.screen.name + "-") != -1;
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
        /* if (name == FILTRO_ACEPTAR) {
            store.dispatch(showWarning("FILTRO", "Se aplica el filtro Hernan", "fondoAmarillo", 4000));
        } */
        /* if (name == FILTRO_CANCELAR) {
            store.dispatch(showWarning("FILTRO", "Se cancela el filtro", "fondoAmarillo", 4000));
        } */
        if (name == EXPORT_EXCEL_OK) {
            let csv = '';
            // Get the headers
            let headers = Object.keys(this.grid[0]);
            csv += headers.join(';') + '\n';
            // Add the data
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
    refrescar() {
        const verLegajos = this.shadowRoot.querySelector("ver-legajos");
        if (verLegajos) {
            this.item = null;
            this.grid = [];
            verLegajos.refresh();
        }
    }
    async detalle() {
        if (!this.item) {
            store.dispatch(showWarning("", "Debe seleccionar una fila", "fondoAmarillo", 4000));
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
    abrirLegajosEnviados() {
        this.dispatchEvent(new CustomEvent("abrir-legajos-enviados", {
            detail: { legajo: this.item },
            bubbles: true,
            composed: true
        }));
    }

    documentos() {
        this.shadowRoot.getElementById("fiscalizacionDocumentos").hidden = false;
    }
    filtrar() {
        this.shadowRoot.getElementById("filtro").hidden = false;
    }
 
    historial() {
        if (!this.item) {
            store.dispatch(showWarning("Validación", "Debe seleccionar una fila", "fondoAmarillo", 4000));
            return;
        }

        const token = localStorage.getItem("token");
        //console.log("Token enviado al backend:", token);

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

        /* 		const actas = this.shadowRoot.getElementById("legajoActas");
                actas.dataSource = legajoConDatos.actas; */
        actas.grid = actas.dataSource;
        //actas.requestUpdate();

    }

    _filtrar(texto) {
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

    willUpdate(changedProps) {
        if (changedProps.has("searchText")) {
            this._filtrar(this.searchText);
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
            reloadTrigger: {
                type: Number
            },
            searchText: {
                type: String
            },
            paginaActual: { type: Number, state: true },
			porPagina: { type: Number, state: true },
			totalResultados: { type: Number, state: true },
        };
    }
}
window.customElements.define("ver-fiscalizacion", verFiscalizacion);
