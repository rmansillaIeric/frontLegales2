import { LitElement, html, css } from 'lit';

export class Footer extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    footer {
      background-color: var(--on-primario); 
      color: var(--on-terciario); 
      padding: 0.5rem 0;
      width: 100%;
    }

    .container {
      padding: 0 1.5rem;
      text-align: center;
    }

    p {
      font-size: 0.55rem; 
      font-weight: 500;
      margin: 0;

    }
  `;

  render() {
    return html`
      <footer>
        <div class="container">
          <p>© IERIC 2025. Todos los derechos reservados.</p>
        </div>
      </footer>
    `;
  }
}

customElements.define('app-footer', Footer);
