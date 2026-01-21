/** @format */

import { html, LitElement, css } from "lit";
import {unsafeHTML} from 'lit-html/directives/unsafe-html.js';
import { store } from "../../redux/store";
import { connect } from "@brunomon/helpers/connect";
const SHOW = "ui.alert.timeStamp";

export class AlertControl extends connect(store, SHOW)(LitElement) {
    constructor() {
        super();
        this.hidden = true;
    }
    static get styles() {
        return css`
            :host{
            }
            :host[hidden] {
                display: none;
            }
            dialog{
                display:grid;
                grid-auto-flow: row;
				padding:0;
				border:0;
				border-radius: 0.4rem;
                background-color:#ECE6EE;
                color: #1E1C21;
                padding:.7rem .6rem .5rem .6rem;
            }
            dialog::backdrop{
                background-color: rgba(0, 0, 0,.5);
                -webkit-backdrop-filter: blur(1px);
                backdrop-filter: blur(1px);
            }
            .header{
                font-size:.8rem;
                font-weight:600;
                padding-bottom: .5rem;
                text-align: left;
            }
            .body{
                width: 10rem;
                font-size:.7rem;
                font-weight:100;
                border-top: solid 1px #959595;
                color: #7e7e7e;
                /*border-bottom: solid 1px #1E1C21;*/
                padding:.5rem 0;
                text-align: left;
            }
            .footer{
                padding-top: .6rem;
                justify-self: right;
            }
            button{
                border:0;
                background-color:transparent;
                color: #6A5898;
                font-size:.7rem;
                font-weight:700;
                cursor:pointer;
            }
                
        `;
    }
    render() {
        return html`<dialog>
            <div class="header">${unsafeHTML(this.titulo)}</label></div>
            <div class="body">${unsafeHTML(this.mensaje)}</label></div>
            <div class="footer">
                <button @click="${this.cerrar}">
                    <div>OK</div>
                </button>
            </div>
        </dialog>`;
    }

    stateChanged(state, name) {
        if (name == SHOW) {
            this.titulo = state.ui.alert.titulo;
            this.mensaje = state.ui.alert.mensaje;
            this.renderRoot.querySelector("dialog").showModal();
            this.hidden = false;
        }
    }
    cerrar(e) {
        e.stopPropagation();
        this.renderRoot.querySelector("dialog").close();
        this.hidden = true;
    }
    static get properties() {
        return {
            hidden: {
                type: Boolean,
                reflect: true,
            },
            titulo: { type: String, reflect: true },
            mensaje: { type: String, reflect: true },
        };
    }
}
window.customElements.define("alert-control", AlertControl);
