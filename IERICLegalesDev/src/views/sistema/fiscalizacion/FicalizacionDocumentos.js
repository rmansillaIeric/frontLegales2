/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";

import { showAlert, showConfirm } from "../../../redux/ui/actions";

import { dmdGridBase } from "../../componentes/grid/js/dmdGridBase";
import { dmdGrid } from "../../componentes/grid/css/dmdGrid";
import { dmdGridThemeNormal } from "../../componentes/grid/css/dmdGridThemeNormal";
import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";

import { FiscalizacionDocumentosScreen } from "./FiscalizacionDocumentosScreen";
import { FiscalizacionVerDocumentos } from "./FiscalizacionVerDocumentos";

import { eliminar as confirmEliminar } from "../../../redux/pageFiscalizacionDocumento/actions";

const CONFIRM_ELIMINAR = "pageFiscalizacionDocumento.eliminar.timeStamp";

const TABLE = "referidos.timeStamp";
const TABLE_ERROR = "referidos.errorTimeStamp";

export class FicalizacionDocumentos extends dmdGridBase(
  connect(store, CONFIRM_ELIMINAR, TABLE, TABLE_ERROR)(LitElement)
) {
  constructor() {
    super();
    this.dataSource = [];
    this.grid = [];
    this.item = null;
    this.dato = [
      { id: 1, tipo: "Cedula", observaciones: "del IMR", imgen: 1 },
      {
        id: 2,
        tipo: "Acta de Inspeccion",
        observaciones: "Original",
        imgen: 3,
      },
      {
        id: 3,
        tipo: "Carta Documento",
        observaciones: "Copia original",
        imgen: 1,
      },
      { id: 4, tipo: "Escrito", observaciones: "", imgen: 1 },
    ];
  }
  firstUpdated() {
    super.firstUpdated();
    this.grid = this.dataSource;
  }
  willUpdate(changedProperties) {
    if (changedProperties.has("hidden")) {
      if (this.shadowRoot.getElementById("dialogo")) {
        if (!this.hidden) {
          this.shadowRoot.getElementById("dialogo").showModal();
          this.dataSource = this.dato;
          this._buscarDmdGrid();
        } else {
          this.shadowRoot.getElementById("dialogo").close();
        }
      }
    }
  }
  static get styles() {
    return css`
      ${dmdInput}
      ${dmdSelect}
			${dmdButton}
			${dmdGrid}
			${dmdGridThemeNormal}
			:host {
        display: grid;
      }
      :host([hidden]) {
        display: none;
      }
      #dialogo {
        padding: 0;
        border: 0;
        border-radius: 0.4rem;
      }
      dialog::backdrop {
        background-color: rgba(0, 0, 0, 0.5);
        -webkit-backdrop-filter: blur(1px);
        backdrop-filter: blur(1px);
      }
      #div-cuerpo {
        display: grid;
        width: auto;
        height: auto;
        background-color: var(--formulario);
        font-size: var(--font-header-h1-menos-size);
        justify-content: center;
        align-content: flex-start;
        grid-gap: 0.2rem;
        padding: 0.2rem;
        box-sizing: border-box;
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
        grid-template-columns: 10rem 24rem;
        border-bottom: 0;
      }
    `;
  }
  render() {
    return html`
      <dialog id="dialogo">
        <div id="div-cuerpo">
          <div class="dmd-grid dmd-grid-theme-normal">
            <div class="dmd-grid-velo" hidden></div>
            <div class="dmd-grid-cabecera">
              <div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div>
              <label id="tituloGrilla">Documentacion de las actas</label>
              <div class="dmd-grid-cabecera-find">
                <input
                  class="dmd-grid-cabecera-find-input"
                  hidden
                  type="text"
                  autocomplete="off"
                  value=""
                />
                <buscar class="dmd-grid-cabecera-find-buscar"
                  >${SVGS["SEARCH"]}</buscar
                >
                <cerrar class="dmd-grid-cabecera-find-cerrar" hidden
                  >${SVGS["CLOSE"]}</cerrar
                >
              </div>
            </div>

            <div class="dmd-grid-cuerpo">
              <div class="dmd-grid-menu">
                <div @click=${this._menuAmpliarDmdGrid}>
                  ${SVGS["FLECHARIGTH"]}<label style="display:none"></label>
                </div>
                <div title="Atras" atras @click=${this.atras}>
                  ${SVGS["BACK"]}<label style="display:none">Atras</label>
                </div>
                <div view @click=${this.refrescar}>
                  ${SVGS["REFRESH"]}<label style="display:none"
                    >Refrescar</label
                  >
                </div>
                <div view @click=${this.agregar}>
                  ${SVGS["MAS"]}<label style="display:none">Agregar</label>
                </div>
                <div view @click=${this.editar}>
                  ${SVGS["EDIT"]}<label style="display:none">Editar</label>
                </div>
                <div view @click=${this.eliminar}>
                  ${SVGS["TRASH"]}<label style="display:none">Eliminar</label>
                </div>
                <div view @click=${this.visualizar}>
                  ${SVGS["VER"]}<label style="display:none">Visualizar</label>
                </div>
              </div>
              <div class="dmd-grid-datos">
                <div class="dmd-grid-datos-titulos">
                  <div
                    .campo=${"tipo"}
                    dmd-grid-orden
                    class="dmd-grid-datos-titulo"
                  >
                    <label>Tipo</label>
                  </div>
                  <div
                    .campo=${"observaciones"}
                    dmd-grid-orden
                    class="dmd-grid-datos-titulo"
                  >
                    <label>Observaciones</label>
                  </div>
                </div>
                ${this.grid.map((item, index) => {
                  return html`
                    <div
                      class="dmd-grid-datos-registros"
                      .item=${item}
                      .index=${index}
                      @click=${this._seleccionarRegistroDmdGrid}
                    >
                      <div
                        class="dmd-grid-datos-registro"
                        style="text-align:left;"
                      >
                        ${item.tipo}
                      </div>
                      <div
                        class="dmd-grid-datos-registro"
                        style="text-align:left;"
                      >
                        ${item.observaciones}
                      </div>
                    </div>
                  `;
                })}
              </div>
            </div>
          </div>
        </div>
      </dialog>
      <fiscalizacion-documentos-screen
        id="fiscalizacionDocumentosScreen"
      ></fiscalizacion-documentos-screen>
      <fiscalizacion-ver-documentos
        id="fiscalizacionVerDocumentos"
      ></fiscalizacion-ver-documentos>
    `;
  }

  stateChanged(state, name) {
    //this.hidden=true;
    if (name == CONFIRM_ELIMINAR) {
      store.dispatch(
        showAlert(
          "Documentacion",
          "Se eliminara el documento.<br>Tipo: " +
            this.item.tipo +
            "<br>Observaciones: " +
            this.item.observaciones
        )
      );
    }
  }
  visualizar() {
    this.shadowRoot.getElementById("fiscalizacionVerDocumentos").hidden = false;
  }
  agregar() {
    let c = this.shadowRoot.getElementById("fiscalizacionDocumentosScreen");
    c.item = null;
    c.hidden = false;
  }
  editar() {
    if (this.shadowRoot.querySelector("[seleccionado]")) {
      let c = this.shadowRoot.getElementById("fiscalizacionDocumentosScreen");
      c.item = {
        tipo: 2,
        observaciones: this.item.observaciones,
        comprobante: "c:/midocumento.pdf",
      };
      c.hidden = false;
    } else {
      store.dispatch(showAlert("IMR Legales", "No hay fila seleccionada"));
    }
  }
  eliminar() {
    if (this.shadowRoot.querySelector("[seleccionado]")) {
      store.dispatch(
        showConfirm(
          "Documentacion",
          "<b>Seguro de elinar la documentacion:</b><br><li>Tipo: " +
            this.item.tipo +
            "<br><li>Observaciones: " +
            this.item.observaciones,
          confirmEliminar()
        )
      );
    } else {
      store.dispatch(showAlert("IMR Legales", "No hay fila seleccionada"));
    }
  }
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
    };
  }
  _itemSeleccionado(e) {
    this.item = e.currentTarget.item;
  }
}
window.customElements.define("ficalizacion-documentos", FicalizacionDocumentos);
