import { LitElement, html, css } from "lit";
import { LegajoDatos } from "../historial/LegajoDatos.js";
import { SVGS } from "../../../../../assets/icons/svgs";
import { dmdButton } from "../../../css/dmdButton";
import { actaDetalleFiscalizacion } from "../DetalleFiscalizacion.js";
import { FiscalizacionActas } from "../FiscalizacionActas.js";
import { FiscalizacionArticulos } from "../FiscalizacionArticulos.js";


export class AbrirLegajo extends LitElement {
  static styles = css`
    ${dmdButton}
    :host {
      font-family: Inter, Arial, sans-serif;
      display: block;
    }

    :host([hidden]) { display: none; }

    .modal {
      position: fixed;
      inset: 0;
      z-index: 50;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    #div-cuerpo {
      width: 60%;
      max-width: 800px;
      max-height: 90%;
      background-color: var(--formulario, white);
      border-radius: 0.5rem;
      box-sizing: border-box;
      overflow-y: auto;
      box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    }

    #div-titulo {
      display: grid;
      place-items: center;
      position: relative;
      height: 65px;
      background-color: var(--primario);
      color: var(--on-primario);
      font-size: 16px;
      font-weight: 600;
      padding: 0 2.5rem;
      box-sizing: border-box;
    }

    .dmd-grid-cerrar-detalle {
      position: absolute;
      right: 0.4rem;
      top: 50%;
      transform: translateY(-50%);
      cursor: pointer;
      font-size: 1.2rem;
    }

    .tabs {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 0rem 0rem 0rem;
      border-bottom: 1px solid var(--borde);
      background: var(--fondo);
    }

    .tab-buttons {
      display: flex;
      gap: 0.25rem;
    }

    .tab-btn {
      font-size: 0.53rem;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem 0.5rem 0 0; 
      font-weight: 400; 
      border: none;
      cursor: pointer;
      background: var(--fondo);
      color: var(--on-terciario);
    }

    .tab-btn.active {
      background: white;
      color: var(--primario);
      border-bottom: 2px solid white;
    }
    #div-titulo .dmd-grid-cerrar-detalle svg path:last-child {
      fill: var(--fondo);
    }
      
    .content {
      padding: 0 1rem 0rem;
      overflow-y: auto;
      background: var(--fondo);
      height: 275px;
      overflow: hidden;
    }

    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      height: 10rem;
      color: var(--primary);
      font-size: 14px;
    }

    .dmd-grid-cerrar-detalle svg {
      width: 30px;   
      height: 30px;     
    }

    .loading .spinner {
      display: inline-block;
      animation: spin 1s linear infinite;
      font-size: 1.4rem;
    }
  .div-botones {
      display: flex;             
      justify-content: flex-end; 
      padding: 1rem;            
      box-sizing: border-box;
      gap: 0.5rem; 
      background: var(--fondo);         
   }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

  `;

  static get properties() {
    return {
      data:{ type: Object },
      actaDeObra: { type: String },
      legajoData: { type: Object },
      loadingTab: { type: Boolean },
      activeTab: { type: String },
      searchText: { type: String },
      contenido: { type: Boolean}
    };
  }

  constructor() {
    super();
    this.actaDeObra = '';
    this.legajoData = null;
    this.loadingTab = false;
    this.activeTab = 'detalle';
    this.hidden = true;
    this.searchText = "";
  }

  _onClose() {
    this.hidden = true;
  }

  _setTab(tab) {
    this.activeTab = tab;
  }

  disconnectedCallback() {
     // Llama al callback de LitElement si existe
    super.disconnectedCallback?.();
    if (typeof this.__storeUnsubscribe === "function") {
        this.__storeUnsubscribe();
        this.__storeUnsubscribe = null;
    }
}


  open(item, token) {
    this.actaDeObra = item.actaDeObra ?? item.id ?? 'Desconocido';
    this.loadingTab = true;
    this.hidden = false;
    this.legajoData = null;

    const legajoId = item.actaDeObra ?? item.id;

    LegajoDatos(item, token)
      .then(data => {
        console.log("Datos recibidos de HistorialDatos:", data);
        this.legajoData = data;
      })
      .catch(err => {
        console.error("Error cargando historial:", err);
        this.legajoData = { actaDetalleFiscalizacion: [],FiscalizacionActas: [], FiscalizacionActas: [] };
      })
      .finally(() => {
        this.loadingTab = false;
        this.requestUpdate();
      });
  }

  render() {

    return html`
      <div class="modal">
        <div id="div-cuerpo">
          <div id="div-titulo">
             Legajo N° ${this.actaDeObra}
            <div class="dmd-grid-cerrar-detalle" @click=${this._onClose}>  ${SVGS["CLOSE"]}</div>
          </div>

          <div class="tabs">
            <div class="tab-buttons">
              <button class="tab-btn ${this.activeTab === 'detalle' ? 'active' : ''}" 
                      @click=${() => this._setTab('detalle')}>Detalle de Legajo</button>  
              <button class="tab-btn ${this.activeTab === 'actas' ? 'active' : ''}" 
                      @click=${() => this._setTab('actas')}>Actas de Obra</button>                     
              <button class="tab-btn ${this.activeTab === 'articulos' ? 'active' : ''}" 
                      @click=${() => this._setTab('articulos')}>Articulos</button>
            </div>
          </div>

          <div class="content">
            ${this.loadingTab
        ? html`<div class="loading"><span class="spinner">⟳</span>Cargando..</div>`
        : html`
            ${this.activeTab === 'detalle'
  ? html`
      <acta-detalle-fiscalizacion
        .data=${this.legajoData}
        embebido
        ?hidden=${!this.legajoData}>
      </acta-detalle-fiscalizacion>
    `
  : this.activeTab === 'actas'
    ? html`
        <fiscalizacion-actas
          .data=${this.legajoData}>
        </fiscalizacion-actas>
      `
    : html`
        <fiscalizacion-articulos
          .data=${this.legajoData}
          .searchText=${this.searchText}>
        </fiscalizacion-articulos>
      `
}

                `}

          </div>

          <div class="div-botones">
          <button class="dmd-button" normal bordeRedondo @click=${this._onClose}>Cerrar</button>
        </div>    
        </div>
      </div>
    `;
  }
}

customElements.define('abrir-legajo', AbrirLegajo);
