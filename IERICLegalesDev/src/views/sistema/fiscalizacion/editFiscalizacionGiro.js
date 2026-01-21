/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../../assets/images/images";
import { SVGS } from "../../../../assets/icons/svgs";
import { dmdButton } from "../../css/dmdButton";
import { dmdInput } from "../../css/dmdInput";
import { dmdSelect } from "../../css/dmdSelect";
import { cambioGiro } from "./filtro/giroUtils";

import { aceptar, cancelar } from "../../../redux/pageAbmFiscalizacionFiltro/actions";
import { showWarning, showConfirm } from "../../../redux/ui/actions";

const anchoMaxino = "8rem";
const anchoMinino = "2.2rem";
export class editFiscalizacionGiro extends connect(store)(LitElement) {
  constructor() {
     super();
     this.mostrar = false;
     this._data = {};
     this.datosRepresentaciones = [];
     this.giroModificado = false;
     this.ultimoGiroSeleccionado = null;
     this.giroSeleccionado = null;
     this.hidden = true;
     this.mostrarSelectRepresentacion = false;
     this.girosLegajo = [];
   }
 
   set data(value) {
     this._data = value || {};
 
     // seteamos idGiroOriginal si aún no fue seteado y value tiene idGiro
     if (!this.idGiroOriginal && value?.idGiro) {
       this.idGiroOriginal = String(value.idGiro).trim();
 
       console.log(" idGiroOriginal seteado en:", this.idGiroOriginal);
     }

     if(value?.id){
      this.legajoId = value.id;
     }
     if (this.girosLegajo.length && this._data.nombre) {
       const giroEncontrado = this.giros.find(
         (e) => e.nuevoId === this._data.nombre
       );
       if (giroEncontrado) {
         this._data.idGiro = giroEncontrado.id;
       }
     }
   }
   get data() {
     return this._data;
   }
 
   willUpdate(changedProperties) {
     if (changedProperties.has("hidden")) {
       const dialog = this.shadowRoot.getElementById("dialogo");
       if (dialog) {
         if (!this.hidden) {
           dialog.classList.add("modal");
         } else {
           dialog.classList.remove("modal");
         }
       }
 
       const select = this.shadowRoot.getElementById("estadogiro");
       if (select) {
         select.value = "";
       }
 
 
       this.mostrarSelectRepresentacion = false;
 
     }
   }
   static get styles() {
     return css`
       ${dmdInput}
       ${dmdSelect}
       ${dmdButton}
 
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
     /*   dialog::backdrop {
         background-color: rgba(0, 0, 0, 0.5);
         backdrop-filter: blur(1px);
       } */
 
       #dialogo.modal {
         position: fixed;
         top: 0;
         left: 0;
         right: 0;
         bottom: 0;
         background-color: rgba(0, 0, 0, 0.5);
         backdrop-filter: blur(1px);
         -webkit-backdrop-filter: blur(1px);
 
         display: flex;
         align-items: center;
         justify-content: center;
         z-index: 9999;
       }
 
     #div-cuerpo {
				display: grid;
				height: auto;
				background-color: var(--formulario);
				font-size: var(--font-header-h1-menos-size);
				justify-content: center;
				align-content: flex-start;
				grid-gap: 0.2rem;
				padding-bottom: 0.5rem;
				box-sizing: border-box;
				border: 0;
				border-radius: 0.4rem;
				min-width: 250px;
				box-shadow: 0 0 10px rgba(0,0,0,0.25);
			}
		  #div-titulo {
				display: grid;
				place-items: center;
				position: relative;
				height: 65px;
				background-color: var(--primario);
				color: var(--on-primario);
				font-size: 22px;
				padding: 0 1.6rem;
				box-sizing: border-box;
				border-radius: 0.4rem 0.4rem 0 0;
			}
      #div-detalle {
				display: grid;
				width: auto;
				height: auto;
				/* padding: 0.5rem 0rem; */
				font-size: var(--font-header-h2-size);
				align-items: center;
				gap: 0.5rem;
				margin: 0 auto;
			}
       .dmd-grid-cerrar-detalle {
         position: absolute;
         right: 0.3rem;
         top: 50%;
         transform: translateY(-50%);
         cursor: pointer;
       }
 
       .dmd-grid-cerrar-detalle svg {
         width: 32px;
         height: 32px;
       }
 
       #dialogo .validacion {
       position: absolute;
       z-index: 9999;
       }
       
       #div-titulo .dmd-grid-cerrar-detalle svg path:last-child {
			fill: var(--fondo);
			}
 
       
 
 	#div-botones {
				display: grid;
				grid-template-columns: min-content min-content;
				padding-top: 0.5rem;
				gap: 0.5rem;
				justify-content: right;
				padding-right: 0.4rem;
			}
 
       #selectOpcion {
         display: grid;
         gap: 0.3rem;
       }
       .altura-fija {
         height: 80px;
       }

       	.texto-ayuda {
			font-size: 0.5rem;
			color: var(--text-secondary);
			line-height: 1.3;
			}
			.texto-ayuda .bold {
			font-weight: bold;
			}

     `;
   }
 
   render() {
     console.log("Renderizando con idGiro:", this.data?.idGiro);
     console.log("Resultado con Giro:", this.data?.giro);
 
     return html`
     
       <div id="dialogo" class="${this.hidden ? "" : "modal"}" role="dialog" aria-modal="true">
         <div id="div-cuerpo">
           <div id="div-titulo">
             Girarlo a 
             <div class="dmd-grid-cerrar-detalle" @click=${this.cancelar}>
               ${SVGS["CLOSE"]}
             </div>
           </div>
     <div
   id="div-detalle"
   class=${["IMR", "Fiscalización", "Legales"].some((txt) => this.data?.giro?.includes(txt)) ? "altura-fija" : ""}
 >

 	<p class="texto-ayuda">
					Girar el Legajo
					<span class="bold">
					${this._data?.actaDeObra || "Sin Acta"}
					</span>
          <br />
          a un nuevo departamento o área
				</p>
   <div id="selectOpcion" class="dmd-select" helper>
     <label>Giro</label>
     <select
       id="estadogiro"
       .value=${String(this.data?.idGiro || "")}
       @change=${this.cambioGiro}
     >
     <option value="" selected>Selecciona giro</option>
       ${store.getState().giros.all.entities?.map(
       (item) => html`<option value=${String(item.id)}>${item.descripcion}</option>`
     )}
     </select>
 
     ${this.mostrarSelectRepresentacion ? html`
       <select
         id="datosrepresentaciones"
         style="margin-top: 0.5rem; margin-bottom: 0.5rem;"
         @change=${this.cambioRepresentacion}
       >
         <option disabled selected value="">Seleccione</option>
         ${this.datosRepresentaciones.length
           ? this.datosRepresentaciones.map(
             (item) => html`<option value=${item.id}>${item.nombre}</option>`
           )
           : html`<option disabled>Cargando...</option>`}
       </select>
     ` : html`<div style="height: 0.5rem;"></div>`}
 
     <div style="margin-top: 0.5rem;">Debe seleccionar una opción</div>
     <div>Debe seleccionar una opción</div>
     ${SVGS["INFO"]}
   </div>
 </div>
           <div id="div-botones">
             <button class="dmd-button" soloTexto @click=${this.cancelar}>Cancelar</button>
             <button class="dmd-button" normal bordeRedondo @click=${this.aceptar}>Aceptar</button>
           </div>
         </div>
       </div>
     `;
 
 
   }
 
   async fetchRepresentaciones() {
     try {
       const response = await fetch("https://localhost:44372/v1/Representacion/get-representaciones");
       if (!response.ok) throw new Error("Network response was not ok");
       const data = await response.json();
       this.datosRepresentaciones = [...data];
       console.log("Render ejecutado con representaciones:", this.datosRepresentaciones);
       this.requestUpdate();
     } catch (error) {
       console.error("Error fetching data:", error);
     }
   }
 
   async aceptar() {
     const estadoSelect = this.shadowRoot.getElementById("estadogiro");
     const etapa = estadoSelect?.value;
     const legajoId = this.data?.legajoId;
     const selectRepresentacion = this.shadowRoot.getElementById("datosrepresentaciones");
     const representacionId = selectRepresentacion?.value || "0";
 

     if (!etapa || String(etapa).trim() === "") {
  store.dispatch(
    showWarning(
      "",
      "Debe seleccionar un giro",
      "fondoAmarillo",
      4000
    )
  );
  return;
}
 
     if (!etapa || String(etapa).trim() === "" || String(etapa).trim() === String(this.idGiroOriginal).trim()) {
       store.dispatch(
         showWarning(
           "",
           "Debe seleccionar un giro diferente al actual",
           "fondoAmarillo",
           4500
         )
       );
       return;
     }
     if (this.mostrarSelectRepresentacion && (!representacionId || representacionId === "0")) {
 
       store.dispatch(
         showWarning("", "Debe seleccionar una representación.", "fondoAmarillo", 4000)
       );
       return;
     }
 
     if (etapa === representacionId) {
       store.dispatch(
         showWarning(
           "",
           "Debe seleccionar una representacion diferente al actual",
           "fondoAmarillo",
           4000
         )
       );
       return;
     }
 
     if (String(etapa) === String(this.idGiroOriginal)) {
       store.dispatch(
         showWarning(
           "",
           "Debe seleccionar un giro diferente al actual",
           "fondoAmarillo",
           4000
         )
       );
       return;
     }
 
     if (!etapa || etapa <= 0) {
       store.dispatch(
         showWarning("Error", "Debe ingresar un giro diferente", "fondoAmarillo", 4000)
       );
       return;
     }
 
     try {
         const payload = {
     legajoId,
     etapa,
     representacionId,
   };
 
   console.log(" Datos que se enviarán al backend (payload):", payload);
       const response = await fetch("https://localhost:44372/v1/legajos/Girar", {
         method: "PUT",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
           legajoId: legajoId,
           etapa: String(etapa),               
           representacion: String(representacionId)
 
         }),
       });
       if (response.ok) {
         const giros = store.getState().giros.all.entities;
         const giroSeleccionado = giros.find((g) => g.id == etapa);
         const descripcionGiro = giroSeleccionado?.descripcion ?? "";
         //const nuevaFechaGiro = this.giros.find(e => e.id == etapa)?.fechaGiro ?? "";
         const nuevaData = {
           ...this.data,
           giro: descripcionGiro,
           fechaGiro: new Date().toLocaleDateString("es-AR"),
           representacionNombre: this.data.representacionNombre || "",
         };
 
         window.dispatchEvent(
           new CustomEvent("giro-actualizado", {
 
             detail: {
               legajoId: legajoId,
               data: nuevaData,
             },
             bubbles: true,
             composed: true,
           })
         );
         window.dispatchEvent(new CustomEvent("refrescar-legajos"));
         const dialog = this.shadowRoot.getElementById("dialogo");
         if (dialog?.open) {
           dialog.close();
         }
         store.dispatch(showWarning("", "giro actualizado", "fondoAmarillo", 3500));
         this.hidden = true;
       } else {
         const errorText = await response.text();
 
       }
     } catch (error) {
       console.error("Error de red:", error);
       store.dispatch(showWarning("Error de conexión", "No se pudo conectar con el servidor.", "fondoError", 4000));
     }
   }
   cambioRepresentacion(e) {
     const select = e.target;
     const id = select.value;
     const nombre = select.options[select.selectedIndex]?.text ?? "";
 
     this.data = {
       ...this.data,
       representacionId: id,
       representacionNombre: nombre,
     };
     console.log("Representacion seleccionada: ", id, nombre);
   }
 
   connectedCallback() {
     super.connectedCallback();
     this.fetchRepresentaciones();
   }
   cambioGiro(e) {
     const nuevoId = e.target.value;
 
     this.giroSeleccionado = nuevoId;
     //this.giroSeleccionado = e.target.value;
     const giros = store.getState().giros.all.entities;
     const giroSeleccionado = giros.find((g) => g.id == nuevoId);
     const descripcion = giroSeleccionado?.descripcion ?? "";
     this.mostrarSelectRepresentacion = (descripcion) === "Representación";
 
     // verificamos si el giro se modifica mas de una vez
     if (this.ultimoGiroSeleccionado !== null && this.ultimoGiroSeleccionado !== nuevoId) {
       this.giroModificado = true;
     }
     this.ultimoGiroSeleccionado = nuevoId;
 
     const representacionId =
       this.giroModificado && descripcion == "Representación" ? "0" : this.data.representacionId ?? "0";
     this.data = {
       ...this.data,
       idGiro: nuevoId,
       giro: descripcion,
       representacionId,
     };
     console.log("cambio de giro", this.data);
     this.requestUpdate();
 
   }
 
   cancelar() {
     const dialog = this.shadowRoot.getElementById("dialogo");
     if (dialog?.open) {
       dialog.close();
     }
     this.hidden = true;
     store.dispatch(cancelar());
   }
   stateChanged() {
     this.hidden = true;
   }
 
   firstUpdated() {
     const dialog = this.shadowRoot.getElementById("dialogo");
     if (dialog) {
       dialog.addEventListener("close", () => (this.hidden = true));
     }
 
     const selectGiro = this.shadowRoot.getElementById("estadogiro");
     if (selectGiro) {
       selectGiro.value = "";
     }
 
     // Mostrar select de representacion solo si data.giro es "Representación"
     if (this.data?.giro === "Representación") {
 
       this.data = {
         ...this.data,
         idGiro: "",
       };
       this.mostrarSelectRepresentacion = true;
     } else {
       this.mostrarSelectRepresentacion = false;
     }
 
     this.idGiroOriginal = this.data?.idGiro; 
   }
   updated(changedProperties) {
     super.updated(changedProperties);
 
     if (changedProperties.has("data") || changedProperties.has("hidden")) {
       const dialog = this.shadowRoot.getElementById("dialogo");
       if (dialog && !this.hidden) {
         //   dialog.showModal();
       }
     }
 
     if (
       this?.data.giro === "Representación" &&
       this.data?.representacionId &&
       this.datosRepresentaciones.length
     ) {
       const selectRep = this.shadowRoot.getElementById("datosrepresentaciones");
       if (selectRep) {
         selectRep.value = String(this.data.representacionId);
       }
     }
   } 
   static get properties() {
     return {
       mostrar: { type: Boolean, reflect: true },
       hidden: { type: Boolean, reflect: true },
       data: { type: Object },
       datosRepresentaciones: { type: Array },
     };
   }
 }
 
window.customElements.define("edit-ficalizacion-giro", editFiscalizacionGiro);
