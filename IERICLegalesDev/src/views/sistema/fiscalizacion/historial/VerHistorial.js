import { LitElement, html, css } from "lit";
import { HistorialDatos } from "./HistorialDatos";
import { HistorialEstado } from "./HistorialEstado.js";
import { HistorialGiros } from "./HistorialGiros.js";
import { SVGS } from "../../../../../assets/icons/svgs";
import { dmdButton } from "../../../css/dmdButton";




export class VerHistorial extends LitElement {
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
      actaDeObra: { type: String },
      historialData: { type: Object },
      loadingTab: { type: Boolean },
      activeTab: { type: String },
      searchText: { type: String }
    };
  }

  constructor() {
    super();
    this.actaDeObra = '';
    this.historialData = null;
    this.loadingTab = false;
    this.activeTab = 'estados';
    this.hidden = true;
    this.searchText = "";
  }

  _onClose() {
    this.hidden = true;
  }

  _setTab(tab) {
    this.activeTab = tab;
  }

  open(item, token) {
    this.actaDeObra = item.actaDeObra ?? item.id ?? 'Desconocido';
    this.loadingTab = true;
    this.hidden = false;
    this.historialData = null;

    const legajoId = item.actaDeObra ?? item.id;

    HistorialDatos(item, token)
      .then(data => {
        console.log("Datos recibidos de HistorialDatos:", data);
        this.historialData = data;
      })
      .catch(err => {
        console.error("Error cargando historial:", err);
        this.historialData = { historialEstados: [], historialGiros: [] };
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
            Historial de Legajo N° ${this.actaDeObra}
            <div class="dmd-grid-cerrar-detalle" @click=${this._onClose}>  ${SVGS["CLOSE"]}</div>
          </div>

          <div class="tabs">
            <div class="tab-buttons">
              <button class="tab-btn ${this.activeTab === 'estados' ? 'active' : ''}" 
                      @click=${() => this._setTab('estados')}>Estados</button>
              <button class="tab-btn ${this.activeTab === 'giros' ? 'active' : ''}" 
                      @click=${() => this._setTab('giros')}>Giros</button>
            </div>
          </div>

          <div class="content">
            ${this.loadingTab
        ? html`<div class="loading"><span class="spinner">⟳</span>Cargando historial...</div>`
        : html`
                  ${this.activeTab === 'estados'
            ? html`<historial-estado .data=${this.historialData}></historial-estado>`
            : html`

                   <historial-giros
                    .data=${this.historialData}
                    .searchText=${this.searchText}>
                  </historial-giros>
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

customElements.define('ver-historial', VerHistorial);
