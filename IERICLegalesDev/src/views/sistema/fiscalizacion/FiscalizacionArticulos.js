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

export class FiscalizacionArticulos extends dmdGridBase(
  connect(store, CONFIRM_ELIMINAR, TABLE, TABLE_ERROR)(LitElement)
) {
  constructor() {
    super();
    this.dataSource = [];
    this.grid = [];
    this.item = null;
    this.dato = [];
  }
firstUpdated() {
    super.firstUpdated();
    this.grid = this.dataSource;

    // Escuchar eventos de legajo desde el detalle
    this.addEventListener("legajo-seleccionado", (e) => {
      const legajo = e.detail.item;
      if (legajo?.articulo && legajo.articulo.length > 0) {
        this.dataSource = legajo.articulo;
        this.grid = this.dataSource;
        this._buscarDmdGrid();
      } else {
        this.dataSource = [];
        this.grid = [];
      }
      this.hidden = false; 
      const dialogo = this.shadowRoot.getElementById("dialogo");
      if (dialogo) dialogo.showModal();
    });
  }

  willUpdate(changedProperties) {
    if (changedProperties.has("hidden")) {
      const dialogo = this.shadowRoot.getElementById("dialogo");
      if (dialogo) {
        if (!this.hidden) {
          dialogo.showModal();
          this._buscarDmdGrid();
        } else {
          dialogo.close();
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
        box-sizing: border-box;
      }
      .dmd-grid {
        height: 100%;
        min-height: 100%;
        width: 100%;
        box-sizing: border-box;
        /* padding: 0.1rem; */
      }
      .dmd-grid-datos-titulos,
      .dmd-grid-datos-registros {
        grid-template-columns: 10rem 8rem 8rem;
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
              <!-- <div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div> -->
<!--               <label id="tituloGrilla">Articulos</label>
 -->              <div class="dmd-grid-cabecera-find">
                <input
                  class="dmd-grid-cabecera-find-input"
                  hidden
                  type="text"
                  autocomplete="off"
                  value=""
                />
             <!--    <buscar class="dmd-grid-cabecera-find-buscar"
                  >${SVGS["SEARCH"]}</buscar
                > -->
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
              </div>
              <div class="dmd-grid-datos">
                <div class="dmd-grid-datos-titulos">
                  <div
                    .campo=${"articulo"}
                    dmd-grid-orden
                    class="dmd-grid-datos-titulo"
                  >
                    <label>Codigo</label>
                  </div>
                      <div
                    .campo=${"articulo"}
                    dmd-grid-orden
                    class="dmd-grid-datos-titulo"
                  >
                    <label>Descripcion</label>
                  </div>
                  <div
                    .campo=${"cantidad"}
                    dmd-grid-orden
                    class="dmd-grid-datos-titulo"
                  >
                    <label>Cantidad</label>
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
                        style="text-align:center;"
                      >
                        ${item.codigo}
                      </div>
                        <div
                        class="dmd-grid-datos-registro"
                        style="text-align:center;"
                      >
                        ${item.descripcion}
                      </div>
                      <div
                        class="dmd-grid-datos-registro"
                        style="text-align:right;"
                      >
                        ${item.cantidad}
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
window.customElements.define("fiscalizacion-articulos", FiscalizacionArticulos);
