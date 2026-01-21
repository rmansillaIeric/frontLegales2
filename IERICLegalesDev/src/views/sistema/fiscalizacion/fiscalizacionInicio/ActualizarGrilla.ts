import { LitElement, html } from "lit";

export class ActualizarGrilla extends LitElement {

    data;
    refreshTrigger;
    grid;
    static get properties() {
        return {
            data: { type: Array },
            refreshTrigger: { type: Number },
            grid: { type: Array, state: true }
        };
    }
    constructor() {
        super();
        this.data = [];
        this.refreshTrigger = 0;
        this.grid = [];
    }
    updated(changedProps) {

        if (changedProps.has("data")) {
            this.grid = [...this.data];
            this._emitChange();
        }

        if (changedProps.has("refreshTrigger")) {
            this.grid = [...this.data];
            this._emitChange();
        }
    }

    _emitChange() {
        this.dispatchEvent(
            new CustomEvent("grid-updated", {
                detail: { data: this.grid },
                bubbles: true,
                composed: true,
            })
        );
    }

    render() {
        return html``;
    }
}

customElements.define("grid-updater", ActualizarGrilla);
