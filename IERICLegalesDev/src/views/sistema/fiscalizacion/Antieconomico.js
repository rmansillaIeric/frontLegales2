import { LitElement, html, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { dmdButton } from "../../css/dmdButton";


export class AntieconomicoHandler extends connect(store)(LitElement) {
  static properties = {
    legajoId: { type: String },
    mensaje: { type: String, state: true },
    hidden: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    this.legajoId = "";
    this.mensaje = "";
    this.hidden = true;
  }

  static styles = css`
   ${dmdButton}
    :host {
      display: grid;
    }

    /* :host([hidden]) { display: none; } */

    dialog {
      padding: 0;
      border: 0;
      border-radius: 0.5rem;
      max-width: 400px;
      width: 90%;
    }

    dialog::backdrop {
      background: rgba(0, 0, 0, 0.4);
    }

    .modal-content {
      display: grid;
      gap: 0.5rem;
      padding: 0.5rem;
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
      background-color: var(--fondo);
    }

    #div-detalle {
		  display: grid;
			height: 175px;
			/* padding: 0.5rem 0rem; */
			font-size: var(--font-header-h2-size);
			align-items: center;
			gap: 0.5rem;
			margin: 0 auto;
     margin-left: 45px;
	  }

    .buttons {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .texto-ayuda {
			font-size: 0.5rem;
			color: var(--text-secondary);
			line-height: 1.3;
			}
		.texto-ayuda .bold {
			font-weight: bold;
			}
    button {
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
    #div-botones {
			display: grid;
			grid-template-columns: min-content min-content;
			padding-top: 0.5rem;
			gap: 0.5rem;
			justify-content: right;
			padding-right: 0.4rem;
		}     
  `;

  show(legajoId) {
    if (!legajoId) return console.error("Debe pasar un legajoId válido");
    this.legajoId = legajoId;
    this.mensaje = "";
    this.hidden = false;
  }

  close() {
    this.hidden = true;
    this.legajoId = "";
    this.mensaje = "";
  }

  async marcarAntieconomico() {
    if (!this.legajoId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      this.mensaje = "No hay token disponible";
      return;
    }

    try {
      const res = await fetch(
        `https://localhost:44372/v1/legajos/Anti-economico/${this.legajoId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ antieconomico: true }),
        }
      );

      if (!res.ok) throw new Error("Error al actualizar el estado");

      this.mensaje = "El expediente fue clasificado como antieconómico";

      this.dispatchEvent(
        new CustomEvent("antieconomico-update", {
          detail: { legajoId: this.legajoId },
          bubbles: true,
          composed: true,
        })
      );

      setTimeout(() => this.close(), 2500);
    } catch (err) {
      console.error(err);
      this.mensaje = "Error al actualizar el estado antieconómico";
    }
  }
  async updated(changedProperties) {
    if (changedProperties.has("hidden")) {
      await this.updateComplete;
      const dialog = this.shadowRoot.getElementById("dialogo");
      if (!dialog) return;

      if (!this.hidden) {
        dialog.showModal();
      } else {
        dialog.close();
      }
    }
  }
  render() {
    return html`
    <dialog id="dialogo">
      <div class="modal-content">


      <div id="div-detalle">
        <p class="texto-ayuda">
          ¿Desea marcar este legajo como antieconómico?
        </p>

        ${this.mensaje
        ? html`
              <p class="texto-ayuda">
                ${this.mensaje}
              </p>
            `
        : null}

</div>

        <div class="div-botones">
          <button class="dmd-button" soloTexto @click=${this.close}>
            Cancelar
          </button>
          <button
            class="dmd-button"
            normal
            bordeRedondo
            @click=${this.marcarAntieconomico}
          >
            Aceptar
          </button>
        </div>

      </div>
    </dialog>
  `;
  }

}

window.customElements.define("antieconomico-handler", AntieconomicoHandler);
