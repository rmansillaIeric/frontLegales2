/** @format */
import { html, LitElement, css } from "lit";
import { store } from "../../../redux/store";
import { connect } from "@brunomon/helpers";
import { isInLayout } from "../../../redux/screens/screenLayouts";
import { showWarning, showMsgBox } from "../../../redux/ui/actions";
import { goTo, goHistoryPrev } from "../../../redux/routing/actions";
import { SVGS } from "../../../../assets/icons/svgs";

import { dmdGridBase } from "../../componentes/grid/js/dmdGridBase";
import { dmdGrid } from "../../componentes/grid/css/dmdGrid";
import { dmdGridThemeNormal } from "../../componentes/grid/css/dmdGridThemeNormal";
import { dmdInput } from "../../css/dmdInput";
import { dmdButton } from "../../css/dmdButton";

import { verRoles } from "./verRoles";


import { getAll as getTable } from "../../../redux/usuarios/actions";

const MEDIA_CHANGE = "ui.media.timeStamp";
const SCREEN = "screen.timeStamp";

const SHOW = "pageAbmUsuarios.show.timeStamp";

const TABLE = "usuarios.all.timeStamp";
const TABLE_ERROR = "usuarios.all.errorTimeStamp";

const ACTIVAR_INTEGRANTE = "sectores.activarIntegrante.timeStamp";
const ACTIVAR_INTEGRANTE_ERROR = "sectores.activarIntegrante.errorTimeStamp";

export class abmUsuarios extends dmdGridBase(connect(store, SHOW,ACTIVAR_INTEGRANTE, ACTIVAR_INTEGRANTE_ERROR, TABLE, TABLE_ERROR, MEDIA_CHANGE, SCREEN)(LitElement)) {
	constructor() {
		super();
		this.area = "body";
		this.current = "";
		this.hidden = true;
		this.dataSource = [];
		this.item = {};
		this.grid = [];
		this.usuarioRol = "CEMAP";
	}
	firstUpdated() {
		super.firstUpdated();
		//this.grid = this.dataSource;
	}
	static get styles() {
		return css`
			${dmdGrid}
			${dmdGridThemeNormal}
			${dmdInput}
			${dmdButton}
			:host {
				display: grid;
				position: absolute;
				top:0;
				bottom:2rem;
				left: 0;
				right:0;
				background-color: var(--aplicacion);
				grid-gap: 1rem;
				justify-items: center;
			}

			:host([hidden]) {
				display: none;
			}
			.dmd-grid {
				height: 100%;
				min-height: 20rem;
				width: 100%;
			}
			.dmd-grid-datos-titulos,
			.dmd-grid-datos-registros {
				grid-template-columns: 14rem 14rem 13rem 6rem 14rem;
			}
			.dmd-grid-datos-registros[fondorojo] {
				color: var(--color-error) !important;
			}
			.dmd-grid-datos-registros[fondoverde] {
				color: green !important;
			}
			svg{
				width:1.4rem;
				height: auto;
			}
			*[hidden] {
				display: none !important;
			}
		`;
	}
	get _verRoles() {
		return this.shadowRoot.getElementById("verRoles");
	}
	render() {
		return html`
			<div class="dmd-grid dmd-grid-theme-normal">
				<div class="dmd-grid-velo" hidden></div>
				<div class="dmd-grid-cabecera">
					<div @click=${this._menuOcultarDmdGrid}>${SVGS["MENU"]}</div>
					<label>Administracion roles de usuarios</label>
					<div class="dmd-grid-cabecera-find">
						<input class="dmd-grid-cabecera-find-input" hidden type="text" autocomplete="off" value="" />
						<buscar class="dmd-grid-cabecera-find-buscar">${SVGS["SEARCH"]}</buscar>
						<cerrar class="dmd-grid-cabecera-find-cerrar" hidden>${SVGS["CLOSE"]}</cerrar>
					</div>
				</div>

				<div class="dmd-grid-cuerpo">
					<div class="dmd-grid-menu">
						<div title="Mostar / ocultar barra de menu" @click=${this._menuAmpliarDmdGrid}>${SVGS["FLECHARIGTH"]}<label style="display:none"></label></div>
						<div title="Roles" @click=${this.roles} ?hidden=${this.usuarioRol == "" || this.accion == "view"}>${SVGS["ROL"]}<label style="display:none">Roles</label></div>
						<div title="Activar" @click=${this.activar} ?hidden=${this.usuarioRol == "" || this.accion == "view"}>${SVGS["KEY"]}<label style="display:none">Activar</label></div>
					</div>
					<div class="dmd-grid-datos">
						<div class="dmd-grid-datos-titulos">
							<div .campo=${"apellido"} dmd-grid-orden class="dmd-grid-datos-titulo">
								<label>Apellido</label>
							</div>
							<div .campo=${"nombre"} dmd-grid-orden class="dmd-grid-datos-titulo">
								<label>Nombre</label>
							</div>
							<div .campo=${"email"} dmd-grid-orden class="dmd-grid-datos-titulo">
								<label>Email</label>
							</div>
							<div .campo=${"__activo"} dmd-grid-orden class="dmd-grid-datos-titulo">
								<label>Activo</label>
							</div>
							<div .campo=${"contacto"} class="dmd-grid-datos-titulo">
								<label>Contacto</label>
							</div>
						</div>
						${this.grid.map((item, index) => {
							return html`
								<div class="dmd-grid-datos-registros" .item=${item} .index=${index} ?fondorojo=${item.estado == "Rechazado"} ?fondoverde=${item.estado == "Conciliado"} @click=${this._seleccionarRegistroDmdGrid}>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.apellido}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.nombre}</div>
									<div class="dmd-grid-datos-registro" style="text-align:left">${item.email}</div>
									<div class="dmd-grid-datos-registro" style="text-align:center">${item.__activo}</div>
									<div class="dmd-grid-datos-registro" style="text-align:rigth">${item.contacto}</div>
								</div>
							`;
						})}
					</div>
				</div>
			</div>
			<ver-roles id="verRoles" hidden></ver-roles>
		`;
	}
	roles() {
		let seleccionado = this.shadowRoot.querySelector("[seleccionado]");
		if (seleccionado) {
			if (seleccionado.item.activo) {
				//store.dispatch(verRoles__Load01(this.item, this.item.sector, "edit"));
				this._verRoles.items = this.item.roles;
				this._verRoles.accion = "add";
				this._verRoles.mostrar = new Date().getTime();
			} else {
				store.dispatch(showWarning("Atencion!", "El usuario no esta activado.", "fondoError", 3000));
			}
		} else {
			store.dispatch(showWarning("Atencion!", "No selecciono registro.", "fondoError", 3000));
		}
	}
	activar(e) {
		let seleccionado = this.shadowRoot.querySelector("[seleccionado]");
		if (seleccionado) {
			if (!seleccionado.item.activo) {
				let body = {};
				body.identificador = seleccionado.item.identificacion;
				body.sectorId = seleccionado.item.sector.id;
				//store.dispatch(activarIntegrante(body));
			} else {
				store.dispatch(showWarning("Atencion!", "El usuario no esta activado.", "fondoError", 3000));
			}
		} else {
			store.dispatch(showWarning("Atencion!", "No selecciono registro.", "fondoError", 3000));
		}
	}

	_itemSeleccionado(e) {
		this.item = e.currentTarget.item;
	}
	atras() {
		store.dispatch(goHistoryPrev());
	}
	stateChanged(state, name) {
		if (name == SCREEN || name == MEDIA_CHANGE) {
			this.mediaSize = state.ui.media.size;
			this.hidden = true;
			this.current = state.screen.name;
			const haveBodyArea = isInLayout(state, this.area);
			const SeMuestraEnUnasDeEstasPantallas = "-abmUsuarios-".indexOf("-" + state.screen.name + "-") != -1;
			if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
				this.hidden = false;
				store.dispatch(getTable());
			}
		}
		if (name == SHOW) {
			store.dispatch(goTo("abmUsuarios"));
		}
		if (name == TABLE) {
			this.dataSource = state.usuarios.all.entities;
			this.grid = [];
			this.dataSource.forEach((item, index) => {
				item.__activo = item.activo ? "Activo" : "Inactivo";
				this.grid.push(item);
			});
			//this.grid = this._buscarDmdGrid();
			this._buscarDmdGrid();
			//this.update();
		}
		if (name == TABLE_ERROR && state.screen.name == "abmUsuarios") {
			store.dispatch(showWarning("Error", "No se pudo acceder a los datos, verifique su conexion", "fondoError", 4000));
		}
		if (name == ACTIVAR_INTEGRANTE) {
			store.dispatch(getTable());
			store.dispatch(showWarning("Activado", "El usuario fue activado", "fondoOk", 4000));
		}
		if (name == ACTIVAR_INTEGRANTE_ERROR && state.screen.name == "abmUsuarios") {
			store.dispatch(showWarning("Error", "No se pudo activar al usuario, verifique su conexion", "fondoError", 4000));
		}
	}

	static get properties() {
		return {
			grid: {
				type: Object,
				state: true,
			},
			mediaSize: {
				type: String,
				reflect: true,
				attribute: "media-size",
			},
			layout: {
				type: String,
				reflect: true,
			},
			hidden: {
				type: Boolean,
				reflect: true,
			},
			area: {
				type: String,
			},
			current: {
				type: String,
				reflect: true,
			},
		};
	}
}
window.customElements.define("abm-usuarios", abmUsuarios);
