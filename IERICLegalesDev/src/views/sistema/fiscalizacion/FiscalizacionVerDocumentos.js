/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";

import { showAlert, showConfirm } from "../../../redux/ui/actions";

import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdButtonFloat } from "../../css/dmdButtonFloat";

export class FiscalizacionVerDocumentos extends connect(store)(LitElement) {
  constructor() {
    super();
    this.documento = "";
  }
  firstUpdated() {
    super.firstUpdated();
  }
  willUpdate(changedProperties) {
    if (changedProperties.has("hidden")) {
      if (this.shadowRoot.getElementById("dialogo")) {
        if (!this.hidden) {
          this.shadowRoot.getElementById("dialogo").showModal();
          this.documento = "https://www.uocra.net/imagenes/fondo.png";
        } else {
          this.shadowRoot.getElementById("dialogo").close();
        }
      }
    }
  }
  static get styles() {
    return css`
      ${dmdInput}
      ${dmdButtonFloat}
      :host {
        display: grid;
        overflow: hidden;
      }
      :host([hidden]) {
        display: none;
      }
      #dialogo {
        padding: 0;
        border: 0;
        border-radius: 0.4rem;
        overflow: hidden;
        background-color: transparent;
      }
      dialog::backdrop {
        background-color: rgba(0, 0, 0, 0.5);
        -webkit-backdrop-filter: blur(1px);
        backdrop-filter: blur(1px);
      }
      #div-cuerpo {
        display: grid;
        grid-template-rows: 80vh 10vh;
        background-color: transparent;
        width: 60vw;
        height: 90vh;
        font-size: var(--font-header-h1-menos-size);
        justify-content: center;
        align-content: flex-start;
        grid-gap: 0.2rem;
        overflow: hidden;
      }
      #frame-01 {
        width: inherit;
        height: 100%;
      }
      #boton-close {
        bottom: 0;
        right: 1rem;
        width: 1.8rem;
        height: 1.8rem;
        background-color: var(--warning);
      }
      #boton-download {
        bottom: 0;
        right: 4rem;
        width: 1.8rem;
        height: 1.8rem;
        background-color: var(--terciario);
      }
      #div-label {
        position: absolute;
        bottom: 0.4rem;
        left: 0rem;
        font-size: var(--font-label-size);
        color: white;
        opacity: 0.8;
      }
    `;
  }
  render() {
    return html`
      <dialog id="dialogo">
        <div id="div-cuerpo">
          <iframe id="frame-01" frameborder="0" src=${this.documento}></iframe>
          <div id="div-label">Visualizador de documentos</div>
          <button
            id="boton-close"
            class="dmd-button-float"
            title="Volver a la pantalla anterior"
            @click="${this.atras}"
          >
            ${SVGS["CLOSE"]}
          </button>
          <button
            id="boton-download"
            class="dmd-button-float"
            title="Download el documento"
          >
            ${SVGS["DOWNLOAD"]}
          </button>
        </div>
      </dialog>
    `;
  }

  stateChanged(state, name) {}
  atras() {
    this.hidden = true;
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
      documento: {
        type: String,
        reflect: true,
      },
    };
  }
}
window.customElements.define(
  "fiscalizacion-ver-documentos",
  FiscalizacionVerDocumentos
);
