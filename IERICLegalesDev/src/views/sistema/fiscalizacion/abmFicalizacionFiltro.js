/** @format */
import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";
import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";

import { aceptar, cancelar } from "../../../redux/pageAbmFiscalizacionFiltro/actions";

const anchoMaxino = "8rem";
const anchoMinino = "2.2rem";
export class abmFicalizacionFiltro extends connect(store)(LitElement) {
    constructor() {
        super();
        this.mostrar = false;
        this.dis_ieric = false;
        this.dis_acta = false;
        this.dis_cuit = false;
        this.dis_grupo1 = false;
    }
    willUpdate(changedProperties) {
        if (changedProperties.has("hidden")) {
            if (this.shadowRoot.getElementById("dialogo")) {
                if (!this.hidden) {
                    this.shadowRoot.getElementById("dialogo").showModal()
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
			:host([hidden]) {
				display: none;
			}
			#dialogo{
				padding:0;
				border:0;
				border-radius: 0.4rem;
			}
			dialog::backdrop{
                background-color: rgba(0, 0, 0,.5);
				-webkit-backdrop-filter: blur(1px);
                backdrop-filter: blur(1px);
           }
			#div-cuerpo{
				display:grid;
				width: auto;
				height:auto;
				background-color: var(--formulario);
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
                padding:0.5rem;
                font-size: var(--font-header-h2-size);
                grid-template-columns:repeat(4,1fr);
                align-items: center;
                gap:.5rem;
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
			#div-fechas{
				display: grid;
				padding:.5rem 1rem;
				box-sizing: border-box;
				border: 2px solid var(--on-aplicacion-separador);
				font-size: var(--font-bajada-size);
				grid-gap:.2rem;
				border-radius: 0.4rem;
			}
			#div-fechas-titulo{
				font-size: var(--font-bajada-size);
				font-weight:700;
			}
			#div-fechas-imputs{
				display: grid;
				grid-template-columns:50% 50%;
				gap:.5rem;
			}
			#div-fechas-comentarios{
				box-sizing: border-box;
				padding-top:.2rem;
				font-size: var(--font-bajada-size);
			}
			#div-botones{
				display: grid;
				grid-template-columns:min-content min-content ;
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
				<div class="dmd-input" helper>
					<label ?apagar=${this.dis_acta}>Acta</label>
					<input type="number" id="acta" ?apagar=${this.dis_acta} @keyup=${this.changeActa} @change=${this.changeActa} autocomplete="off" placeholder="12323" value="" />
					<div>Debe el numero de acta</div>
					<span>Numero de acta</span>
					${SVGS["INFO"]}
				</div>
				<div id="div-ieric"  class="dmd-input" helper>
					<label ?apagar=${this.dis_ieric}>IERIC</label>
					<input type="number" id="ieric" ?apagar=${this.dis_ieric} @keyup=${this.changeIeric} @change=${this.changeIeric} autocomplete="off" placeholder="2345" value="" />
					<div>Debe el numero de IERIC</div>
					<span>Numero de IERIC</span>
					${SVGS["INFO"]}
				</div>
				<div class="dmd-input" helper>
					<label ?apagar=${this.dis_cuit}>CUIT</label>
					<input type="number" id="cuit"  ?apagar=${this.dis_cuit} @keyup=${this.changeCuit} @change=${this.changeCuit} autocomplete="off" placeholder="30126547890" value="" />
					<div>Debe el numero de cuit</div>
					<span>Numero de cuit</span>
					${SVGS["INFO"]}
				</div>
				<div id="div-fechas" >
					<div id="div-fechas-titulo" ?apagar=${this.dis_grupo1}>Fechas de fiscalizacion</div>
					<div id="div-fechas-imputs">
						<div class="dmd-input" helper>
							<label ?apagar=${this.dis_grupo1}>Desde</label>
							<input type="date" id="desde" ?apagar=${this.dis_grupo1} @keyup=${this.changeGrupo1} @change=${this.changeGrupo1} autocomplete="off" placeholder="01/12/2023" value="" />
							<div>Debe cargar la fecha</div>
							<span>Fecha de inicio</span>
							${SVGS["INFO"]}
						</div>
						<div class="dmd-input" helper>
							<label ?apagar=${this.dis_grupo1}>Hasta</label>
							<input type="date" id="hasta" ?apagar=${this.dis_grupo1} @keyup=${this.changeGrupo1} @change=${this.changeGrupo1} autocomplete="off" placeholder="01/12/2023" value="" />
							<div>Debe cargar la fecha</div>
							<span>Fecha final</span>
							${SVGS["INFO"]}
						</div>
					</div>
					<div id="div-fechas-comentarios"  ?apagar=${this.dis_grupo1}>(Obligatorios) El rango no debe ser superior a los 90 dias.</div>
				</div>


				<div id="selectOpcion" class="dmd-select" helper>
					<label ?apagar=${this.dis_grupo1}>Estado a consultar</label>
					<select id="estado" ?apagar=${this.dis_grupo1} @change=${this.changeGrupo1}> 
						<option value="" selected>Sin estado</option>
                        ${store.getState().estados.all.entities ? store.getState().estados.all.entities.map((item, index) => {
            return html`
                            <option value=${item.id}>${item.descripcion}</option>
                        `}) : ""};
					</select>
					<div>Debe seleccinar una opcion</div>
					<span>Seleccione un estado</span>
					${SVGS["INFO"]}
				</div>

				<div id="selectGirado" class="dmd-select" helper>
					<label ?apagar=${this.dis_grupo1}>Girado</label>
					<select id="girado" ?apagar=${this.dis_grupo1} @change=${this.changeGrupo1}>
						<option value="" selected>Sin girar</option>
							${store.getState().giros.all.entities ? store.getState().giros.all.entities.map((item, index) => {
                return html`
                        	    <option value=${item.id}>${item.descripcion}</option>
                        	`}) : ""};}
					</select>
					<div>Debe seleccionar una opción</div>
					<span>Seleccione una opción</span>
					${SVGS["INFO"]}
				</div>

				<div id="div-botones">
					<button  class="dmd-button" soloTexto @click="${this.cancelar}">Cancelar</button>
					<button class="dmd-button" normal bordeRedondo @click="${this.aceptar}">Filtrar</button>
				</div>

			</div>
		</dialog>

		`;
    }
    changeActa(e) {
        let r = e.currentTarget.value != ""
        this.a_ieric(r)
        this.a_cuit(r)
        this.a_grupo1(r)
    }
    changeIeric(e) {
        let r = e.currentTarget.value != ""
        this.a_acta(r)
        this.a_cuit(r)
        this.a_grupo1(r)
    }
    changeCuit(e) {
        let r = e.currentTarget.value != ""
        this.a_acta(r)
        this.a_ieric(r)
        this.a_grupo1(r)
    }
    changeGrupo1(e) {
        let desde = this.shadowRoot.getElementById("desde").value;
        let hasta = this.shadowRoot.getElementById("hasta").value;
        let estado = this.shadowRoot.getElementById("estado").value;
        let girado = this.shadowRoot.getElementById("girado").value;
        let r = desde != "" || hasta != "" || estado != "" || girado != ""
        this.a_acta(r)
        this.a_ieric(r)
        this.a_cuit(r)
    }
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
    a_grupo1(p) {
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
    }

    aceptar() {
        let desde = this.shadowRoot.getElementById("desde").value
        let hasta = this.shadowRoot.getElementById("hasta").value
        let estado = this.shadowRoot.getElementById("estado").value
        let item = { desde: desde, hasta: hasta, estado, estado };
        this.hidden = true;
        store.dispatch(aceptar(item))
    }
    cancelar() {
        const campos = ["acta", "ieric", "cuit", "desde", "hasta", "estado", "girado"];

        campos.forEach(id => {
        const el = this.shadowRoot.getElementById(id);
        if (el) el.value = "";
    });

    this.a_acta(false);
    this.a_ieric(false);
    this.a_cuit(false);
    this.a_grupo1(false);



        this.hidden = true;
        store.dispatch(cancelar())
    }
    stateChanged(state, name) {
        this.hidden = true;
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
        };
    }
}
window.customElements.define("abm-ficalizacion-filtro", abmFicalizacionFiltro);
