/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../../assets/images/images";
import { SVGS } from "../../../../../assets/icons/svgs";
import { dmdButton } from "../../../css/dmdButton";
import { dmdInput } from "../../../css/dmdInput";
import { dmdSelect } from "../../../css/dmdSelect";
import { obtenerEstadosLegajo } from "../obtenerEstados";
import { obtenerRepresentacion } from "../ObtenerRepresentaciones";
import { cambioGiro } from "./giroUtils";
import { showConfirm, showWarning } from "../../../../redux/ui/actions";
import { validarActa, validarCUIT, validarIERIC,validarFiltro } from "./LegajoValidaciones";
import { FiltroLimpiar } from "./filtroLimpiar";
import { aceptar, cancelar } from "../../../../redux/pageAbmFiscalizacionFiltro/actions";
import { FechaFiltro } from "./FiltroFecha";

const anchoMaxino = "8rem";
const anchoMinino = "2.2rem";
// Helper para construir parametros de la url
const queryparam = (key, value) => value ? `&${key}=${value}` : "";

export class LegajoFiltro extends FiltroLimpiar(connect(store)(LitElement)
)
{
    constructor() {
        super();
        this.mostrar = false;
        this.dis_ieric = false;
        this.dis_acta = false;
        this.dis_cuit = false;
        this.dis_grupo1 = false;
        this.estadosLegajo = [];
        this._data = {};
        this.datosRepresentaciones = [];
        this.mostrarSelectRepresentacion = false;
    }
    // Getter y setter de data
    set data(value) {
        this._data = value || {};
        if (this.estadosLegajo.length && this._data.estadoDescripcion) {
            const estadoEncontrado = this.estadosLegajo.find(
                (e) => e.nombre === this._data.estadoDescripcion
            );
            if (estadoEncontrado) {
                this._data.estadoId = estadoEncontrado.id;
            }
        }
        this.requestUpdate();
    }
    get data() {
        return this._data;
    }

    willUpdate(changedProperties) {
        if (changedProperties.has("hidden")) {
            if (this.shadowRoot.getElementById("dialogo")) {
                if (!this.hidden) {
                    this.shadowRoot.getElementById("dialogo").show()
                } else {
                    this.shadowRoot.getElementById("dialogo").close()
                }
            }
        }
    }
    static get styles() {
        return css`
            ${dmdInput}
            ${dmdSelect}
            ${dmdButton}

            :host {
                display:grid;               
            }
          /*   :host([hidden]) {
                display: none;
            } */
            #dialogo{
                padding:0;
                border:0;
                border-radius: 0.4rem;
                position: fixed;
                top: var(--dialog-top, 0);
                left: var(--dialog-left, 0);
                margin: 0;
                border: 0.5px solid var(--borde);
                border-radius: 0.5rem;

            }
        /*     dialog::backdrop{
                background-color: rgba(0, 0, 0,.5);
                -webkit-backdrop-filter: blur(1px);
                backdrop-filter: blur(1px);
           } */
            #div-cuerpo{
                display:grid;
                width: 320px;
                height:auto;
                background-color: var(--fondo);
                font-size: var(--font-header-h1-menos-size);
                justify-content: center;
                align-content: flex-start;
                grid-gap:.2rem;
                padding:.5rem;
                box-sizing: border-box;

            }
            #div-titulo {
                display: grid;
                place-items: center;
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
                /* padding:0.5rem; */
                font-size: var(--font-header-h2-size);
                grid-template-columns:repeat(1,1fr);
                align-items: center;
                /* gap:.5rem; */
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

            #div-botones{
                display: grid;
                grid-template-columns:min-content min-content;
                gap:.5rem;
                justify-content: right;
                padding-right:.8rem;
            }

            *[apagar] {
                opacity: .3;
                pointer-events: none;
            }
        `;
    }
    render() {
        return html`
        <dialog id="dialogo">
            <div id="div-cuerpo" >
    <!-- <div id="div-titulo">
                Filtro Legajo
                <div class="dmd-grid-cerrar-detalle" @click=${this.cancelar}>
                ${SVGS["CLOSE"]}
                </div>
            </div> -->

            <div id="div-detalle">
            <div class="dmd-input" helper>
                    <label >Acta de Obra</label>
                    <input type="number" id="acta"  @keyup=${this.changeActa} @change=${this.changeActa} autocomplete="off" placeholder="ingrese numero de acta de obra" value="" />
                    <div>Debe el número de acta</div>
                    ${SVGS["INFO"]}
                </div>
                <div id="div-ieric"  class="dmd-input" helper>
                    <label >IERIC</label>
                    <input type="number" id="ieric"  @keyup=${this.changeIeric} @change=${this.changeIeric} autocomplete="off" placeholder="ingrese IERIC" value="" />
                    <div>Debe el número de IERIC</div>
                    ${SVGS["INFO"]}
                </div>
                <div class="dmd-input" helper>
                    <label >CUIT</label>
                    <input type="number" id="cuit"   @keyup=${this.changeCuit} @change=${this.changeCuit} autocomplete="off" placeholder="ingrese CUIT" value="" />
                    <div>Debe el número de cuit</div>
                    ${SVGS["INFO"]}
                </div>
    
                <div id="selectOpcion" class="dmd-select" helper>
                    <label ?apagar=${this.dis_grupo1}>Estado a consultar</label>
                    <select id="estado" ?apagar=${this.dis_grupo1} @change=${this.changeGrupo1}> 
                        <option value="" selected>Seleccione estado</option>
                    ${this.estadosLegajo.length
                ? this.estadosLegajo.map(
                    (item) => html`
        <option value="${item.id}">
          ${item.nombre}
        </option>
      `
                )
                : html`<option disabled>Cargando...</option>`}
                    </select>
                    <div>Debe seleccionar una opción</div>
                    ${SVGS["INFO"]}
                </div>
            </div>
                
                <div id="selectGirado" class="dmd-select" helper>
                    <label ?apagar=${this.dis_grupo1}>Girado</label>
                    <select id="girado" ?apagar=${this.dis_grupo1} @change=${e => cambioGiro(this, e)}>
                        <option value="" selected>Seleccione un giro</option>
                            ${store.getState().giros.all.entities ? store.getState().giros.all.entities.map((item, index) => {
                    return html`
                                <option value=${item.id}>${item.descripcion}</option>
                            `}) : ""}
                    </select>
                    <div>Debe seleccionar una opción</div>
                    ${SVGS["INFO"]}
                </div>

                 ${this.mostrarSelectRepresentacion
                ? html`
                <div id="selectRepresentacion" class="dmd-select" helper>
                  <label>Representación</label>
                  <select id="representacion">
                    <option value="" selected>Seleccione representación</option>
                    ${this.datosRepresentaciones.map(
                    item => html`<option value=${item.id}>${item.nombre}</option>`
                )}
                  </select>
                  <div>Debe seleccionar una opción</div>
                </div>
              `
                : ""}

                <div id="div-botones">
                    <button  class="dmd-button" soloTexto @click="${this.cancelar}">Cancelar</button>
                    <button class="dmd-button" normal bordeRedondo @click="${this.aceptar}">Filtrar</button>
                </div>
            </div>
        </dialog>

        `;
    }

    formatFechaParaApi(fechaISO) {
  if (!fechaISO) return null;
  const [yyyy, mm, dd] = fechaISO.split("-");
  return `${dd}/${mm}/${yyyy}`;
}


    connectedCallback() {
        super.connectedCallback();
        this.cargarEstadosLegajo();
        this.cargarRepresentaciones();
        const fechaFiltro = this.shadowRoot.getElementById("fecha-filtro");
         if(fechaFiltro){
             fechaFiltro.addEventListener('apply',(e) =>{
                 console.log("Filtro de fechas aplicados:", e.detail.filters);
                 this.FechaFiltro = e.detail.filters;
                 
             });
         } 

    }
    async cargarEstadosLegajo() {
        const data = await obtenerEstadosLegajo();
        this.estadosLegajo = [...data];
    }

    async cargarRepresentaciones() {
        const data = await obtenerRepresentacion();
        this.datosRepresentaciones = [...data];
    }

    limpiarInputs() {
        const root = this.shadowRoot;
        root.getElementById("acta").value = "";
        root.getElementById("ieric").value = "";
        root.getElementById("cuit").value = "";
        root.getElementById("estado").value = "";
        root.getElementById("girado").value = "";

        const rep = root.getElementById("representacion");
        if (rep) rep.value = "";
    }
    limpíarFiltro() {
        const filtro = this.shadowRoot.getElementById("legajofiltro");
        if (filtro) {
            filtro.limpiarInputs();
            this.filtroActivo = true;
        }
    }

    changeActa(e) {
        /* let r = e.currentTarget.value != ""
           this.a_ieric(r)
           this.a_cuit(r) */
        //this.a_grupo1(r)
    }
    changeIeric(e) {
        /*  let r = e.currentTarget.value != ""
         this.a_acta(r)
         this.a_cuit(r) */
        //this.a_grupo1(r)
    }
    changeCuit(e) {
        /*  let r = e.currentTarget.value != ""
         this.a_acta(r)
         this.a_ieric(r) */
        //this.a_grupo1(r)
    }
    /*     changeGrupo1(e) {
            let desde = this.shadowRoot.getElementById("desde").value;
            let hasta = this.shadowRoot.getElementById("hasta").value;
            let estado = this.shadowRoot.getElementById("estado").value;
            let girado = this.shadowRoot.getElementById("girado").value;
            let r = desde != "" || hasta != "" || estado != "" || girado != ""
            this.a_acta(r)
            this.a_ieric(r)
            this.a_cuit(r)
        } */
    a_acta(p) {
        this.dis_acta = p
        if (p) {
            this.shadowRoot.getElementById("acta").value = "";
            this.shadowRoot.getElementById("acta").setAttribute("readonly", null)
        } else {
            this.shadowRoot.getElementById("acta").removeAttribute("readonly")
        }
    }
    a_ieric(p) {
        this.dis_ieric = p
        if (p) {
            this.shadowRoot.getElementById("ieric").value = "";
            this.shadowRoot.getElementById("ieric").setAttribute("readonly", null)
        } else {
            this.shadowRoot.getElementById("ieric").removeAttribute("readonly")
        }
    }
    a_cuit(p) {
        this.dis_cuit = p
        if (p) {
            this.shadowRoot.getElementById("cuit").value = "";
            this.shadowRoot.getElementById("cuit").setAttribute("readonly", null)
        } else {
            this.shadowRoot.getElementById("cuit").removeAttribute("readonly")
        }
    }
    /*   a_grupo1(p) {
          this.dis_grupo1 = p
          if (p) {
              this.shadowRoot.getElementById("desde").value = "";
              this.shadowRoot.getElementById("desde").setAttribute("readonly", null)
              this.shadowRoot.getElementById("hasta").value = "";
              this.shadowRoot.getElementById("hasta").setAttribute("readonly", null)
              this.shadowRoot.getElementById("estado").value = "";
              this.shadowRoot.getElementById("estado").setAttribute("readonly", null)
              this.shadowRoot.getElementById("girado").value = "";
              this.shadowRoot.getElementById("girado").setAttribute("readonly", null)
          } else {
              this.shadowRoot.getElementById("desde").removeAttribute("readonly")
              this.shadowRoot.getElementById("hasta").removeAttribute("readonly")
              this.shadowRoot.getElementById("estado").removeAttribute("readonly")
              this.shadowRoot.getElementById("girado").removeAttribute("readonly")
          }
      } */
    async aceptar() {
        const estadoSelect = this.shadowRoot.getElementById("estado");
        const giradoSelect = this.shadowRoot.getElementById("girado");
        const representacionSelect = this.shadowRoot.getElementById("representacion");

        const estadoTexto =
            estadoSelect?.selectedIndex > 0
                ? estadoSelect.options[estadoSelect.selectedIndex].text
                : "";

        const giradoTexto =
            giradoSelect?.selectedIndex > 0
                ? giradoSelect.options[giradoSelect.selectedIndex].text
                : "";

        const representacionTexto =
            representacionSelect?.selectedIndex > 0
                ? representacionSelect.options[representacionSelect.selectedIndex].text
                : "";

        const ieric = this.shadowRoot.getElementById("ieric").value;
        const acta = this.shadowRoot.getElementById("acta").value;
        const cuit = this.shadowRoot.getElementById("cuit").value;
        const estado = this.shadowRoot.getElementById("estado").value;
        const girado = this.shadowRoot.getElementById("girado").value;
        const representacion = this.shadowRoot.getElementById("representacion")?.value;
        let fechaParams = "";

        if (!validarFiltro({
        ieric,
        acta,
        cuit,
        estado,
        girado,
        representacion,
        fecha: this.FechaFiltro?.length
    })) {
        return; 
    }
       

        if (this.FechaFiltro?.length) {
            const f = this.FechaFiltro[0];
            fechaParams =
               `${queryparam("FechaId", f.FechaId)}` +
               `${queryparam("FechaDesde", this.formatFechaParaApi(f.FechaDesde))}` +
               `${queryparam("FechaHasta", this.formatFechaParaApi(f.FechaHasta))}`
        }
        //validaciones
        if (!validarActa(acta)) return;
        if (!validarIERIC(ieric)) return;
        if (!validarCUIT(cuit)) return;

        this.appliedFilters = [
            { label: "Acta", value: acta },
            { label: "IERIC", value: ieric },
            { label: "CUIT", value: cuit },
            { label: "Estado", value: estadoTexto },
            { label: "Girado", value: giradoTexto },
            { label: "Representación", value: representacionTexto }
        ].filter(f => f.value && f.value.trim() !== "");
        const url =
            `https://localhost:44372/v1/legajos/Filtrar?` +
            `${queryparam("NroIeric", ieric)}` +
            `${queryparam("ActaDeObra", acta)}` +
            `${queryparam("CUIT", cuit)}` +
            `${queryparam("EstadoId", estado)}` +
            `${queryparam("Ubicacion", girado)}` +
            `${queryparam(
                "Representacion",
                this.mostrarSelectRepresentacion ? representacion : null
            )}`
            + fechaParams;

        console.log("Filtro Legajo URL:", url);
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Error al filtrar");
            const data = await response.json();

            //this.hidden = true;
            store.dispatch(aceptar(data));
            this.dispatchEvent(new CustomEvent('filtro-aplicado', {
                detail: { filters: this.appliedFilters },
                bubbles: true,
                composed: true
            }));
            this.hidden = true;
        } catch (error) {
            console.error("Error filtro legajo:", error);
        }
    }

    cancelar() {
        this.resetFiltro();
        this.hidden = true;
        store.dispatch(cancelar())
    }
    stateChanged(state, name) {
        if (name === "pageAbmFiscalizacionFiltro/ACEPTAR" || name === "pageAbmFiscalizacionFiltro/CANCELAR") {
            this.hidden = true;
        }
    }
    static get properties() {
        return {
            mostrar: {
                type: Boolean, reflect: true,
            },
            hidden: {
                type: Boolean, reflect: true,
            },
            dis_ieric: {
                type: Boolean, reflect: true,
            },
            dis_acta: {
                type: Boolean, reflect: true,
            },
            dis_cuit: {
                type: Boolean, reflect: true,
            },
            dis_grupo1: {
                type: Boolean, reflect: true,
            },
            mostrarSelectRepresentacion: {
                type: Boolean
            },
            appliedFilters: { type: Array },
            FechaFiltro: { type: Array }
        };
    }
}
window.customElements.define("legajo-filtro", LegajoFiltro);
