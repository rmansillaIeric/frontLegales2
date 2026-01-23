import { LitElement, html, css } from 'lit';
import { abmFiscalizacion } from "../../fiscalizacion/abmFicalizacion";
import { verFiscalizacion } from './VerFiscalizacion';
import { dmdGrid } from "../../../componentes/grid/css/dmdGrid";
import { dmdButtonFilter } from '../../../css/dmdButtonFilter';
import { SVGS } from "../../../../../assets/icons/svgs";
import { LegajoFiltro } from '../filtro/LegajoFiltro';
import { FechaFiltro } from '../filtro/FiltroFecha';
import { FiltroLimpiar } from '../filtro/filtroLimpiar';


export class FiscaInicio extends LitElement {

    static properties = {
        initialTab: { type: String },
        activeTab: { type: String },
        showSearch: { type: Boolean },
        searchText: { type: String },
        reloadVerFiscalizacion: { type: Number },
        mostrarABM: { type: Boolean },
        filtroActivo: { type: Boolean },
        appliedFilters: { type: Array }
    };

    constructor() {
        super();
        this.initialTab = 'fiscalizacion';
        this.activeTab = 'fiscalizacion';
        this.showSearch = true;
        this.searchText = '';
        this.reloadVerFiscalizacion = 0;
        this.mostrarABM = true;
        this.filtroActivo = false;
        this.appliedFilters = [];
    }

    static styles = css`
         ${dmdButtonFilter}
           :host([hidden]) {
        display: none;
        }   
        :host {
            display: flex;
            flex-direction: column;
            flex: 1;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 6px rgba(0,0,0,.15);
            overflow: visible;
        }

        .header, .subheader {
            display: flex;
            align-items: center;
            padding: 16px 24px 0px;
            border-bottom: 2px solid var(--on-primario);
            background: var(--on-secundario);
        }       
        .subfilter {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 16px 24px;
            border-bottom: 1px solid var(--on-primario);
            background: var(--fondo);
        }

        .breadcrumb-btn {
            color: #777;
            font-weight: bold;
            background: none;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            g|: 6px;
            font-size: 14px;
        }

        .breadcrumb-btn:hover {
            color: #444;
            text-decoration: underline;
        }

        .separator {
            margin: 0 5px;
            color: #DEDFDE;
            font-weight: bold;
        }

        .tabs {
            display: flex;
            gap: 4px;
            padding: 0 0 15px 25px;
            padding-bottom: 0;
            background: var(--fondo);
            border-bottom: 1px solid var(--seleccion);
            overflow-x: auto;
        }

        .tab-btn {
            padding: 8px 16px;
            border-radius: 6px 6px 0 0;
            font-weight: 600;
            border-bottom: 3px solid transparent;
            background: var(--on-secundario);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
            outline: none;
            border: none;
            box-shadow: none;

            white-space: nowrap;
        }

        .tab-btn.active {
            height: 40px;
            background: var(--fondo);
            border-bottom: 3px solid var(--primario);
            color: var(--primario);
        }

        .content {
           /*  padding: 16px; */
            flex-grow: 1;
            border-top: 1px solid  var(--fondo);
            position: relative;
            overflow: auto;
        }      
        .view {
            transition: opacity .4s ease;
        }

        .hidden {
          /*   opacity: 0;
            pointer-events: none;
            position: absolute;
            inset: 0; */
            display: none;
        }

        .visible {
            display: block;
        }

        .search-container {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-left: auto;
        }
        .search-input {
            padding: 6px 10px;
            border: 1px solid var(--fondo);
            color: var(--fondo);
            border-radius: 4px;
            font-size: 14px;
            display: none;
            margin-right: 195px;
        }

        .search-input.visible {
            display: block;
        }

        .icon-btn {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 18px;
            line-height: 1;    
        }

        .icon-btn svg {
            width: 20px;
            height: 20px;           
            fill: var(--primario); 
        }

`;
    firstUpdated() {
        this.activeTab = this.initialTab;
        this.addEventListener("legajos-enviados", (e) => {
            this.changeTab("verfiscalizacion");
        }
        )
        this.addEventListener("filtro-aplicado", (e) => {
            this.filtroActivo = true;
            this.appliedFilters = e.detail.filters;
        })
        this.addEventListener("fecha-aplicada", (e) => {
            this.fechaFiltro = e.detail;
            const newFilters = [...(this.appliedFilters || [])];
            const index = newFilters.findIndex(f => f.label === "Fecha");
            if (index > -1) {
                newFilters[index] = { label: "Fecha", value: this.fechaFiltro.value };
            } else {
                newFilters.push({ label: "Fecha", value: this.fechaFiltro.value });
            }
            this.appliedFilters = newFilters;
            this.filtroActivo = this.appliedFilters.length > 0;

            const abm = this.shadowRoot.getElementById("abmFiscalizacion");
            if (abm && typeof abm.cargarLegajos === "function") {
                abm.cargarLegajos(this.fechaFiltro);
            }
        });

        this.addEventListener("apply", (e) => {
            const fechaFilters = e.detail.filters.map(f => ({
                label: "Fecha",
                value: f.value
            }));

            const otherFilters = this.appliedFilters?.filter(f => f.label !== "Fecha") || [];
            this.appliedFilters = [...otherFilters, ...fechaFilters];
            this.filtroActivo = this.appliedFilters.length > 0;
            const abm = this.shadowRoot.getElementById("abmFiscalizacion");
            if (abm && typeof abm.cargarLegajos === "function") {
                abm.cargarLegajos(e.detail.filters);
            }
        });

    }
    toggleSearch() {
        this.showSearch = !this.showSearch;
    }
    changeTab(tab) {
        this.activeTab = tab;
        if (tab === 'verfiscalizacion') {
            this.reloadVerFiscalizacion++;
            const slot = this.shadowRoot.querySelector('slot[name="verfiscalizacion"]');
            const child = slot?.assignedElements()?.[0];
            if (child) child.setAttribute('reload-trigger', this.reloadVerFiscalizacion);
        }
    }

    updated() {
        const abm = this.shadowRoot.getElementById("abmFiscalizacion");
        const ver = this.shadowRoot.querySelector("ver-fiscalizacion");

        if (abm) abm.searchText = this.searchText;
        if (ver) ver.searchText = this.searchText;
    }

    filtro() {
        const filtro = this.shadowRoot.getElementById("legajoFiltro");
        const boton = this.shadowRoot.querySelector(".dmd-button-filter");

        if (!filtro || !boton) return;
        const dialog = filtro.shadowRoot.getElementById("dialogo");
        if (!dialog) return;
        dialog.style.position = 'absolute';
        dialog.style.zIndex = '1000';
        dialog.style.top = `${boton.offsetTop + boton.offsetHeight + 6}px`;
        dialog.style.left = `${boton.offsetLeft}px`;

        filtro.hidden = false;
    }

    filtroFecha() {
        const filtro = this.shadowRoot.getElementById("fechaFiltro");
        const botonFecha = this.shadowRoot.querySelectorAll(".dmd-button-filter")[1];

        if (!filtro || !botonFecha) return;

        filtro.abrirDialogo();
        const dialog = filtro.shadowRoot.getElementById("dialogo");
        if (!dialog) return;

        dialog.style.position = "absolute";
        dialog.style.zIndex = "1000";
        dialog.style.top = `${botonFecha.offsetTop + botonFecha.offsetHeight + 6}px`;
        dialog.style.left = `${botonFecha.offsetLeft}px`;

        filtro.hidden = false;
    }

    enviar() {

    }
    limpiarfiltro() {
        const filtro = this.shadowRoot.getElementById("legajoFiltro");
        if (filtro) {

            if (typeof filtro.limpiarInputs === "function") {
                filtro.limpiarInputs();
            }
            filtro.cancelar();
            //this.filtroActivo = false;
            this.fechaFiltro = null;
            this.appliedFilters = [];
            this.filtroActivo = false;


            const legajos = this.shadowRoot.getElementById("abmFiscalizacion");
            if (legajos && typeof legajos.cargarLegajos === "function") {
                legajos.cargarLegajos();
            }
        }
    }
    limpiarTodo() {
        this.shadowRoot.querySelectorAll("input, select").forEach(el => {
            el.value = "";
            el.removeAttribute("readonly");
        });
        this.dis_acta = false;
        this.dis_ieric = false;
        this.dis_cuit = false;
        this.dis_grupo1 = false;

        store.dispatch(limpiarfiltro());
        this.hidden = true;
    }
    limpiarInputs() {
        this.resetFiltro();
    }
    render() {
        return html`
        <div class="header">
            <button class="breadcrumb-btn">Fiscalización</button>
            <span class="separator">></span>
            <button class="breadcrumb-btn">
                ${this.activeTab === 'fiscalizacion' ? 'Legajos' : 'Legajos Enviados'}
            </button>
        </div>
        <div class="subheader">
            <h2 style="font-size:20px;font-weight:bold;">Fiscalización</h2>
            <div class="search-container">
                <input
                    class="search-input ${this.showSearch ? 'visible' : ''}"
                    type="text"
                    .value=${this.searchText}
                    placeholder="Buscar..."
                    @input=${e => this.searchText = e.target.value}
                />
                <div class="dmd-grid-cabecera-find">
                                        <input class="dmd-grid-cabecera-find-input" hidden type="text" autocomplete="off" value="" />
                                       <!--  <buscar class="dmd-grid-cabecera-find-buscar">${SVGS["SEARCH"]}</buscar> -->
                                        <cerrar class="dmd-grid-cabecera-find-cerrar" hidden>${SVGS["CLOSE"]}</cerrar>
                                    </div>  
            <button class="icon-btn" @click=${() => this.toggleSearch()}>${SVGS["SEARCH"]}</button>
            </div>
        </div>
        <div class="tabs">
            <button
                class="tab-btn ${this.activeTab === 'fiscalizacion' ? 'active' : ''}"
                @click=${() => this.changeTab('fiscalizacion')}
            >
                Legajos
            </button>
            <button
                class="tab-btn ${this.activeTab === 'verfiscalizacion' ? 'active' : ''}"
                @click=${() => this.changeTab('verfiscalizacion')}
            >
                Legajos Enviados
            </button>
        </div>
<div class="subfilter" style="display: flex; flex-direction: column; align-items: flex-start; gap: 8px;">
    <!-- Botón Filtro -->
  <div style="display: flex; gap: 8px;">
    <button 
        class="dmd-button-filter" normal bordeRedondo @click="${() => this.filtro()}">
        Filtro
    </button>
    <button  
        class="dmd-button-filter" normal bordeRedondo @click="${() => this.filtroFecha()}">
        Fecha
    </button>  
    <button  
        class="dmd-button-filter" normal bordeRedondo     style="margin-left:auto; position:absolute; right:294px;"
  @click="${() => this.enviar()}">
        Enviar
    </button>

  </div>
    <!-- Filtros aplicados -->
    ${this.filtroActivo && this.appliedFilters?.length > 0
                ? html`
            <div class="applied-filters" style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
                <span style="font-size: 13px; font-weight: 500; white-space: nowrap;">Filtros aplicados:</span>
                ${this.appliedFilters.map(f => html`
                    <span style="background: var(--fondo); font-size: 13px; color: var(--primario); padding: 2px 6px; border-radius: 4px;">
                        ${f.label}: ${f.value}
                    </span>
                `)}
                <span style="cursor: pointer; font-size: 13px; color: var(--primario);" @click=${this.limpiarfiltro}>
                    Limpiar todo
                </span>
            </div>
        ` : ''}
</div>

        <div class="content">
            <abm-fiscalizacion
                id="abmFiscalizacion"
                class="${this.activeTab === 'fiscalizacion' ? 'visible' : 'hidden'}">
            </abm-fiscalizacion>

            <ver-fiscalizacion
                .reloadTrigger=${this.reloadVerFiscalizacion}
                .searchText=${this.searchText}
                class="${this.activeTab === 'verfiscalizacion' ? 'visible' : 'hidden'}">
            </ver-fiscalizacion>
        </div>

        <legajo-filtro
        id="legajoFiltro"
        .FechaFiltro=${this.fechaFiltro}
        hidden>
        </legajo-filtro>
        
        <fecha-filtro
        id="fechaFiltro"
        hidden>
        </fecha-filtro>
    `;
    }

}
customElements.define('fiscalizacion-inicio', FiscaInicio);
