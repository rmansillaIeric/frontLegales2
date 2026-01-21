import { LitElement, html, css } from "lit";

export class HistorialEstado extends LitElement {
  static properties = {
    data: { type: Object },
    searchText: { type: String },
  };

  constructor() {
    super();
    this.data = null;
    this.searchText = "";
  }

  static styles = css`
    :host {
      font-size: 1.2rem;
      display: block;
      font-family: var(--font-header, sans-serif);
      font-size: 0.875rem;
      color: var(--on-terciario); 
    }

    .grid-container {
      font-size: 0.5rem;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      max-height: 30vh;
      overflow-y: auto;
      height: 100%;
      width: 100%;
      background-color: var(--bg-formulario, var(--fondo));
      box-sizing: border-box;
    }

    .grid-header {
      text-align: center;
      font-weight: 500;
      border-bottom: 1px solid var(--borde); 
      padding: 0.5rem 0;
      background-color: var(--bg-formulario, var(--fondo)); 
      position: sticky;
      top:0;

      z-index:1000;
    }

    .grid-cell {
      font-size: 0.5rem;
      text-align: center;
      padding: 0.25rem 0;
      border-bottom: 1px solid var(--borde); 
    }

    .empty {
      grid-column: 1 / -1;
      text-align: center;
      color: var(--on-primario-bajada); 
      padding: 2.5rem 0;
    }
  `;

  _getFilteredData() {
    const historial = this.data?.historialEstados ?? [];
    const search = this.searchText.toLowerCase();
    return historial.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(search)
      )
    );
  }
  render() {
    const filtered = this._getFilteredData();
    return html`
      <div class="grid-container">
        ${["Anterior", "Nuevo", "Fecha", "Usuario"].map(
          title => html`<div class="grid-header">${title}</div>`
        )}

        ${filtered.length > 0
          ? filtered.map(
              item => html`
                <div class="grid-cell">${item.estadoAnterior}</div>
                <div class="grid-cell">${item.estadoNuevo}</div>
                <div class="grid-cell">${item.fecha}</div>
                <div class="grid-cell">${item.usuario}</div>
              `
            )
          : html`<div class="empty">Sin historial disponible.</div>`}
      </div>
    `;
  }
}

customElements.define("historial-estado", HistorialEstado);
