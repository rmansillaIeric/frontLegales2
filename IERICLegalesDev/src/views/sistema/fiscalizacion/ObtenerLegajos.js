import { LitElement } from "lit";

export class ObtenerLegajos extends LitElement {
  connectedCallback() {
    super.connectedCallback();
    this.fetchData();
  }
  async fetchData() {
    try {
      const response = await fetch("https://localhost:44372/v1/legajos?FiscalizacionId=1");
      if (!response.ok) throw new Error("Error al obtener los legajos");
      const data = await response.json();
      console.log("legajos obtenidos:", data);
      // Disparamos el evento hacia el padre 
      this.dispatchEvent(
        new CustomEvent("legajos-obtenidos", {
          detail: { data },
          bubbles: true,
          composed: true,
        })
      );
    } catch (error) {
      console.error("Error en fetchData:", error);
      this.dispatchEvent(
        new CustomEvent("error-legajos", {
          detail: { error },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  refresh() {
    this.fetchData();
  }
}

customElements.define("obtener-legajos", ObtenerLegajos);
