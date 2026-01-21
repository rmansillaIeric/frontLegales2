/** @format */
import { LitElement, html, css } from "lit";
import { dmdButton } from "../../css/dmdButton";

export class DmdWarning extends LitElement {
    static get properties() {
        return {
            warning: { type: Object }, 
        };
    }

    constructor() {
        super();
        this.warning = {};
    }

    static get styles() {
        return css`
            ${dmdButton}
            .warning-container {
                position: fixed;
                bottom: 1rem;
                right: 1rem;
                background-color: var(--fondoInformacion);
                padding: 1rem;
                border-radius: 0.4rem;
                box-shadow: 0 0 10px rgba(0,0,0,0.25);
                display: grid;
                gap: 0.3rem;
                min-width: 250px;
                z-index: 1000;
            }
            .warning-titulo {
                font-weight: bold;
            }
        `;
    }
    connectedCallback() {
        super.connectedCallback();
        this.unsubscribe = store.subscribe(() => {
            const state = store.getState();
            this.warning = state.ui.warning;
            this.requestUpdate();
        });
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.unsubscribe && this.unsubscribe();
    }


    render() {
        if (!this.warning || this.warning.hidden) return html``;

        return html`
            <div class="warning-container" style="background-color:${this.warning.backgroundColor}">
                <div class="warning-titulo">${this.warning.titulo}</div>
                <div>${this.warning.subTitulo}</div>
                ${this.warning.button
                    ? html`<button class="dmd-button" normal bordeRedondo @click="${() => this._accionBoton()}">
                        ${this.warning.button.label}
                      </button>`
                    : ""}
            </div>
        `;
    }

    _accionBoton() {
        if (this.warning.button?.callback) this.warning.button.callback();
        // Ocultar warning
        this.warning.hidden = true;
        this.requestUpdate();
    }
}

customElements.define("dmd-warning", DmdWarning);
