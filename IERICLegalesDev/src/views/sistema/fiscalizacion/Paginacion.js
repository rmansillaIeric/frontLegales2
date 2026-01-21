import { LitElement, html, css } from 'lit';

export class Paginacion extends LitElement {
  static properties = {
    totalResultados: { type: Number },
    paginaActual: { type: Number },
    porPagina: { type: Number },
  };

  static styles = css`
      :host {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 10;
    }

    .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      padding: 0 16px;
    }
    .info {
      font-size: 0.55rem;
      color: gray;
    }
    .buttons {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    button {
      border: none;
      background: none;
      padding: 8px 12px;
      border-radius: 4px;
      cursor: pointer;
/*     font-size: 0.875rem;*/      
      color: gray;
    }
    button:hover {
      background-color: var(--on-primario);
    }
    button[disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .active {
      background-color:var(--primario-10);
      color: white;
      font-weight: 500;
    }
    .arrow {
      font-weight: bold;
      font-size: 1rem;
    }
  `;

  constructor() {
    super();
    this.totalResultados = 0;
    this.paginaActual = 1;
    this.porPagina = 10;
  }

  get totalPaginas() {
    return Math.ceil(this.totalResultados / this.porPagina);
  }

  get desdePagina() {
    return (this.paginaActual - 1) * this.porPagina + 1;
  }

  get hastaPagina() {
    return Math.min(this.paginaActual * this.porPagina, this.totalResultados);
  }

  numeroPagina() {
    const paginas = [];
    for (let i = 1; i <= this.totalPaginas; i++) {
      paginas.push(i);
    }
    return paginas;
  }

  cambiarPagina(nuevaPagina) {
    this.paginaActual = nuevaPagina;
    this.dispatchEvent(new CustomEvent('page-change', {
      detail: { nuevaPagina },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html`
      <div class="container">
        <span class="info">
          Mostrando ${this.desdePagina} a ${this.hastaPagina} de ${this.totalResultados} resultados
        </span>

        <div class="buttons">
          <button
            ?disabled=${this.paginaActual === 1}
            @click=${() => this.cambiarPagina(this.paginaActual - 1)}
          >
            <span class="arrow"><</span>
          </button>

          ${this.numeroPagina().map(
      (pagina) => html`
              <button
                class=${pagina === this.paginaActual ? 'active' : ''}
                @click=${() => this.cambiarPagina(pagina)}
              >
                ${pagina}
              </button>
            `
    )}

          <button
            ?disabled=${this.paginaActual === this.totalPaginas}
            @click=${() => this.cambiarPagina(this.paginaActual + 1)}
          >
            <span class="arrow">></span>
          </button>
        </div>
      </div>
    `;
  }
}

customElements.define('ver-paginacion', Paginacion);
