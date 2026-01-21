/** @format */
import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { SVGS } from "../../../../assets/icons/svgs";
import { dmdGridBase } from "../../componentes/grid/js/dmdGridBase";
import { dmdGrid } from "../../componentes/grid/css/dmdGrid";
import { dmdGridThemeNormal } from "../../componentes/grid/css/dmdGridThemeNormal";
import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";
import { LegajoDatos } from "./historial/LegajoDatos";
const CONFIRM_ELIMINAR = "pageFiscalizacionDocumento.eliminar.timeStamp";
const TABLE = "referidos.timeStamp";
const TABLE_ERROR = "referidos.errorTimeStamp";

export class FiscalizacionActas extends dmdGridBase(
  connect(store, CONFIRM_ELIMINAR, TABLE, TABLE_ERROR)(LitElement)
) {
  constructor() {
    super();
    this.dataSource = [];
    this.grid = [];
    this.item = null;
    this.data = null;
  }

  connectedCallback() {
    super.connectedCallback();

    this.addEventListener("legajo-seleccionado", (e) => {
      
      const legajo = e.detail.item;

      console.log("legajo recibido", legajo);
      console.log("acta recibida", legajo.actas);
      // Guardamos el legajo completo
      this.data = legajo;

      if (legajo?.actas && legajo.actas.length > 0) {
        this.dataSource = [...legajo.actas];
        this.grid = [...legajo.actas];
        //this._buscarDmdGrid();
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
      const dialog = this.shadowRoot.getElementById("dialogo");

      if (dialog) {
        if (!this.hidden) dialog.showModal();
        else dialog.close();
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
        backdrop-filter: blur(1px);
      }
      #div-cuerpo {
        display: grid;
        width: auto;
        height: auto;
        background-color: var(--formulario);
        justify-content: center;
        align-content: flex-start;
        grid-gap: 0.2rem;
      }

      .dmd-grid-datos-titulos,
      .dmd-grid-datos-registros {
        grid-template-columns: 5rem 12rem 10rem 5rem 5.5rem 6rem;
      }
    `;
  }

  render() {
    return html`
      <dialog id="dialogo">
        <div id="div-cuerpo">
          <div class="dmd-grid dmd-grid-theme-normal">

            <div class="dmd-grid-cabecera">
              <!-- <div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div> -->
<!--               <label id="tituloGrilla">Actas</label>
 -->            </div>

            <div class="dmd-grid-cuerpo">
              <div class="dmd-grid-menu">
                <div @click=${this._menuAmpliarDmdGrid}>
                  ${SVGS["FLECHARIGTH"]}
                </div>
                <div title="Atras" atras @click=${this.atras}>
                  ${SVGS["BACK"]}
                </div>
                <div view @click=${this.refrescar}>
                  ${SVGS["REFRESH"]}
                </div>
              </div>

              <div class="dmd-grid-datos">
                <div class="dmd-grid-datos-titulos">
                  <div class="dmd-grid-datos-titulo"><label>N° Acta</label></div>
                  <div class="dmd-grid-datos-titulo"><label>Domicilio</label></div>
                  <div class="dmd-grid-datos-titulo"><label>Localidad</label></div>
                  <div class="dmd-grid-datos-titulo"><label>Totales</label></div>
                  <div class="dmd-grid-datos-titulo"><label>Declarados</label></div>
                  <div class="dmd-grid-datos-titulo"><label>No declarados</label></div>
                </div>

                ${this.grid.map(
                  (item, index) => html`
                    <div
                      class="dmd-grid-datos-registros"
                      .index=${index}
                      @click=${this._seleccionarRegistroDmdGrid}
                    >
                      <div style="text-align:center;">${item.nroActa}</div>
                      <div style="text-align:left;">${item.domicilioObra}</div>
                      <div style="text-align:left;">${item.localidadObra}</div>
                      <div style="text-align:right;">${item.obrerosTotales}</div>
                      <div style="text-align:right;">${item.obrerosDeclarados}</div>
                      <div style="text-align:right;">${item.obrerosNoDeclarados}</div>
                    </div>
                  `
                )}
              </div>

            </div>

          </div>
        </div>
      </dialog>
    `;
  }

  _seleccionarRegistroDmdGrid(e) {
    const index = e.currentTarget.index;
    const acta = this.grid[index];

    this.dispatchEvent(
      new CustomEvent("acta-seleccionada", {
        detail: { acta },
        bubbles: true,
        composed: true,
      })
    );
  }

  atras() {
    this.hidden = true;
  }

  stateChanged(state, name) {}

  static get properties() {
    return {
      data: { type: Object },
      mostrar: { type: Boolean, reflect: true },
      hidden: { type: Boolean, reflect: true },
    };
  }
}

window.customElements.define("fiscalizacion-actas", FiscalizacionActas);
