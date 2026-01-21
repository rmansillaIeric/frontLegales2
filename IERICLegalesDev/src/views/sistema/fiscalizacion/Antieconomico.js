import { LitElement, html, css } from "lit";

export class AntieconomicoHandler extends LitElement {
  static properties = {
    legajoId: { type: String },
    mensaje: { type: String, state: true },
    hidden: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    this.legajoId = "";
    this.mensaje = "";
    this.hidden = true; // inicialmente oculto
  }

  static styles = css`
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    }
    .modal {
      background: var(--fondo, white);
      padding: 1.5rem;
      border-radius: 0.5rem;
      max-width: 400px;
      width: 100%;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
    }
    button {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      cursor: pointer;
      margin-right: 0.5rem;
    }
    .mensaje {
      margin-top: 0.5rem;
      color: red;
      font-weight: bold;
    }
  `;

  /** Método público para abrir el modal */
  open(legajoId) {
    this.legajoId = legajoId;
    this.mensaje = "";
    this.hidden = false;
  }

  /** Método para cerrar el modal */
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
        `https://localhost:44372/v1/Legajos/${this.legajoId}/anti-economico`,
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

      // Ocultar modal después de 1 segundo
      setTimeout(() => this.close(), 1000);
    } catch (err) {
      console.error(err);
      this.mensaje = "Error al actualizar el estado antieconómico";
    }
  }

  render() {
    if (this.hidden) return html``; // No renderizar si está oculto

    return html`
      <div class="overlay">
        <div class="modal">
          <div>¿Desea marcar este legajo como antieconómico?</div>
          <button @click=${this.marcarAntieconomico}>Confirmar</button>
          <button @click=${this.close}>Cancelar</button>
          <div class="mensaje">${this.mensaje}</div>
        </div>
      </div>
    `;
  }
}

customElements.define("antieconomico-handler", AntieconomicoHandler);
