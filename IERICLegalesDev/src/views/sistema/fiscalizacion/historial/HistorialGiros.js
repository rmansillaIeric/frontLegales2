import { LitElement, html, css } from "lit";
export class HistorialGiros extends LitElement {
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
      display: block;
      font-family: var(--font-header, sans-serif);
      font-size: 0.875rem;
      color: #1f2937; 
    }

    .grid-container {
      font-size: 0.5rem;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      max-height: 30vh;
      overflow-y: auto;
      width: 100%;
      background-color: var(--bg-formulario, var(--fondo));
      box-sizing: border-box;
 
    }

    .grid-header {
      text-align: center;
      font-weight: 500;
      border-bottom: 1px solid var(--borde);
      background-color: var(--bg-formulario, var(--fondo)); 
      padding: 0.5rem 0;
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
      color: #6b7280; 
      padding: 2.5rem 0;
    }
  `;

  _formatFecha(fechaIso) {
  if (!fechaIso) return "";

  const date = new Date(fechaIso);

  const dia = date.getDate();
  const mes = date.getMonth() + 1;
  const anio = date.getFullYear();

  const horas = date.getHours().toString().padStart(2, "0");
  const minutos = date.getMinutes().toString().padStart(2, "0");
  const segundos = date.getSeconds().toString().padStart(2, "0");

  return `${dia}/${mes}/${anio} ${horas}:${minutos}:${segundos}`;
}


  _getFilteredData() {
    const historial = this.data?.historialGiros ?? [];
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
                <div class="grid-cell">${item.ubicacionAnterior}</div>
                <div class="grid-cell">${item.ubicacionActual}</div>
                <div class="grid-cell">  ${this._formatFecha(item.fechaMovimiento)}</div>
                <div class="grid-cell">${item.usuario}</div>
              `
            )
          : html`<div class="empty">Sin historial disponible.</div>`}
      </div>
    `;
  }
}

customElements.define("historial-giros", HistorialGiros);
