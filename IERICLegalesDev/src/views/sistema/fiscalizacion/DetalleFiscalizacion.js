import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";

import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";
import { FiscalizacionArticulos } from "./FiscalizacionArticulos";
import { FiscalizacionActas } from "./FiscalizacionActas";
import { formatCase } from "../../../libs/funciones";

import { aceptar, cancelar } from "../../../redux/pageAbmFiscalizacionFiltro/actions";

import { LegajoDatos } from "./historial/LegajoDatos";

export class actaDetalleFiscalizacion extends LitElement {
  constructor() {
    super();
    this.__storeUnsubscribe = null;
    this.mostrar = false;
    this.dis_ieric = false;
    this.dis_acta = false;
    this.dis_cuit = false;
    this.dis_grupo1 = false;
    this.data = {};
  }

  static get styles() {
    return css`
      ${dmdInput}
      ${dmdSelect}
      ${dmdButton}

      :host { display:grid; }
      :host([hidden]) { display: none; }

      #dialogo {
        padding:0;
        border:0;
        border-radius: 0.4rem;
      }

      dialog::backdrop {
        background-color: rgba(0, 0, 0,.5);
        -webkit-backdrop-filter: blur(1px);
        backdrop-filter: blur(1px);
      }

      #div-cuerpo {
        display:grid;
        width:auto;
        height:auto;
        background-color: var(--formulario);
        font-size: var(--font-header-h1-menos-size);
        justify-content: center;
        align-content: flex-start;
        grid-gap:.2rem;
        padding-bottom:.5rem;
        box-sizing: border-box;
      }

      #div-titulo {
        display: grid;
        grid-template-columns: 1fr auto;
        /* place-items: center; */
        align-items:center;
        position: relative;
        height: 65px;
        background-color: var(--primario);
        color: var(--on-primario);
        font-size: 22px;
        padding: 0 2.5rem;
        box-sizing: border-box;
      }

      #div-detalle {
        display:grid;
        width:auto;
        height:auto;
        padding:0.5rem;
        font-size: var(--font-header-h2-size);
        grid-template-columns:repeat(4,1fr);
        align-items: center;
        gap:.5rem;
      }

      #div-titulo .dmd-grid-cerrar-detalle svg path:not([fill="none"]) {
        fill: white;
      }


      .dmd-grid-cerrar-detalle {
        position: absolute;
        right: 0.4rem;
        top: 50%;
        transform: translateY(-50%);
        cursor: pointer;
      }

      .dmd-grid-cerrar-detalle svg {
        width: 32px;   
        height: 32px;     
      }

      .razon-truncada {
        max-width: 250px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      #div-botones {
        display: grid;
        grid-template-columns:min-content max-content max-content; 
        gap:.5rem;
        justify-content: right;
        padding-right:.8rem;
      }

      .column-div { grid-column: span 1; }			
      .razon-social-valor { grid-column: span 3; font-weight: 600; }
      .lbl-caption { font-size: var(--font-bajada-size); }
      .lbl-valor { font-size: var(--font-bajada-size); font-weight:600; }
    `;
  }

  render() {
    return html`
      <dialog id="dialogo">
        <div id="div-cuerpo">
          <div id="div-titulo">
            Legajo N° ${this.data?.actaDeObra ?? ''}
            <div class="dmd-grid-cerrar-detalle" @click=${this.cancelar}>
              ${SVGS["CLOSE"]}
            </div>
          </div>

          <div id="div-detalle">
            <label class="column-div lbl-caption">Razón Social:</label>
            <label class="razon-social-valor lbl-valor">${formatCase(this.data?.razonSocial)}</label>

            <label class="lbl-caption">Nro de Legajo:</label>
            <label class="lbl-valor">${this.data?.actaDeObra ?? ''}</label>

            <label class="lbl-caption">IERIC:</label>
            <label class="lbl-valor">${this.data?.nroieric ?? ''}</label>

            <label class="lbl-caption">CUIT:</label>
            <label class="lbl-valor">${String(this.data?.cuit || '').slice(0, 2)}-${String(this.data?.cuit || '').slice(2, 10)}-${String(this.data?.cuit || '').slice(10)}</label>

            <label class="lbl-caption">Fecha de inicio:</label>
            <label class="lbl-valor">${this.data?.fechaInicio ? new Date(this.data?.fechaInicio).toLocaleDateString("fr-FR") : ''}</label>

            <label class="lbl-caption">Fecha Asignado:</label>
            <label class="lbl-valor">${this.data?.fechaAsignacion ? new Date(this.data?.fechaAsignacion).toLocaleDateString("fr-FR") : ''}</label>

            <label class="lbl-caption">Fecha de Fin:</label>
            <label class="lbl-valor">${this.data?.fechaFin ? new Date(this.data?.fechaFin).toLocaleDateString("fr-FR") : ''}</label>

            <label class="lbl-caption">Fecha de Fiscalización:</label>
            <label class="lbl-valor">${this.data?.fechaIngreso ? new Date(this.data?.fechaIngreso).toLocaleDateString("fr-FR") : ''}</label>

            <label class="lbl-caption">Resultado:</label>
            <label class="lbl-valor">${this.data?.resultadoDescripcion ?? ''}</label>

            <label class="lbl-caption">Estado:</label>
            <label class="lbl-valor">${this.data?.estadoDescripcion ?? ''}</label>

            <label class="lbl-caption">Fecha de Estado:</label>
            <label class="lbl-valor">${this.data?.fechaUlitmoEstado ?? ''}</label>

            <label class="lbl-caption">Girado:</label>
            <label class="lbl-valor">${this.data?.giro ?? ''}</label>

            <label class="lbl-caption">Fecha de Girado:</label>
            <label class="lbl-valor">${this.data?.fechaGiro ?? ''}</label>

            <label class="lbl-caption">Inspector:</label>
            <label class="lbl-valor">${formatCase(this.data?.inspectorNombre)}</label>

            <label class="lbl-caption">Representación:</label>
            <label class="lbl-valor">${this.data?.representacion ?? ''}</label>
          </div>

          <div id="div-botones">
            <button class="dmd-button" soloTexto @click="${this.cancelar}">Volver</button>
            <button class="dmd-button" normal bordeRedondo @click="${this.actas}">Actas</button>
            <button class="dmd-button" normal bordeRedondo @click="${this.articulos}">Artículos</button>
            <edit-legajo-estado id="editLegajoEstado" @estado-actualizado=${this._onEstadoActualizado}> </edit-legajo-estado>
          </div>
        </div>

        <fiscalizacion-articulos hidden id="legajoArticulos"></fiscalizacion-articulos>
        <fiscalizacion-actas hidden id="legajoActas"></fiscalizacion-actas>
        <ver-historial hidden id="verHistorial"></ver-historial>
      </dialog>
    `;
  }
disconnectedCallback() {
    if (typeof this.__storeUnsubscribe === "function") {
        this.__storeUnsubscribe();
        this.__storeUnsubscribe = null;
    }
    super.disconnectedCallback?.();
}


  async cargarLegajo(item) {
    try {
      const itemConDatos = await LegajoDatos(item);
      this.data = itemConDatos;
      await this.updateComplete;
      this.showDetail();
    } catch (err) {
      console.error("Error cargando legajo:", err);
    }
  }

  async showDetail() {
    this.hidden = false;
    await this.updateComplete;
    const dialog = this.shadowRoot.getElementById('dialogo');
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  cancelar() {
    const dialog = this.shadowRoot.getElementById("dialogo");

    if(dialog?.open){
      dialog.close();
    }
    this.hidden = true;
    store.dispatch(cancelar());
  }

  // Métodos de actas y artículos
  async actas() {
    await this.updateComplete;

    const actas = this.shadowRoot.getElementById("legajoActas");
    if (!actas) return console.error("No se encontró el componente legajoActas");

    // Enviamos el objeto completo
    actas.data = this.data;
    actas.hidden = false;
    actas.dispatchEvent(new CustomEvent("legajo-seleccionado",{
       detail: { item: this.data },
    bubbles: true,
    composed: true,
    }));
    await actas.updateComplete;
    const dialog = actas.shadowRoot?.getElementById("dialogo");
    if (dialog && !dialog.open) dialog.showModal();
  }


  articulos() {
    const articulos = this.shadowRoot.getElementById("legajoArticulos");
    if (articulos) {
      articulos.hidden = false;
      articulos.dispatchEvent(new CustomEvent("legajo-seleccionado", {
        detail: { item: this.data },
        bubbles: true,
        composed: true,
      }));
    }
  }

  _onEstadoActualizado(e) {
    const { legajoId, nuevoEstadoDescripcion, fechaUlitmoEstado, fechaGiro, giroUltimo } = e.detail;
    if (this.data?.id === legajoId) {
      this.data = {
        ...this.data,
        estadoDescripcion: nuevoEstadoDescripcion,
        fechaUlitmoEstado,
        fechaGiro,
        giro: giroUltimo,
      };
      this.requestUpdate();
    }
  }

  static get properties() {
    return {
      data: { type: Object },
      mostrar: { type: Boolean, reflect: true },
      hidden: { type: Boolean, reflect: true },
      dis_ieric: { type: Boolean, reflect: true },
      dis_acta: { type: Boolean, reflect: true },
      dis_cuit: { type: Boolean, reflect: true },
      dis_grupo1: { type: Boolean, reflect: true },
    };
  }
}

window.customElements.define("acta-detalle-fiscalizacion", actaDetalleFiscalizacion);
