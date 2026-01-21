/** @format */

import { html, LitElement, css } from "lit";
import { store } from "../../redux/store";
import { connect } from "@brunomon/helpers/connect";
import { IMAGES } from "../../../assets/images/images";
import { SVGS } from "../../../assets/icons/svgs";
import { showAlert, showWarning } from "../../redux/ui/actions";
import {} from "../../../css/colors.css";

import { abmFicalizacionFiltro } from "../sistema/fiscalizacion/abmFicalizacionFiltro";

import { cambiar_ancho } from "../../redux/pageLeftMenu/actions";
import { goTo } from "../../redux/routing/actions";
const anchoMaxino = "8rem";
const anchoMinino = "2.2rem";
export class leftMenu extends connect(store)(LitElement) {
	constructor() {
		super();
		this.ancho=anchoMaxino;
		this.menu=[{id:"LeftMenu10",title:"Pantalla inicial",svg:"HOME1",descripcion:"Inicio",page:"inicial",sub:null},
			{id:"LeftMenu20",title:"Fiscalizacion",svg:"POLICY",descripcion:"Fiscalizacion",page:"abmFiscalizacion",sub:null},
			{id:"LeftMenu30",title:"Menu de legales",svg:"BALANCE",descripcion:"Legales",page:"",sub:[
				{id:"LeftMenu40",title:"Tratamiento actas IMR",svg:"DOCS",descripcion:"Acta IMR",page:"ee"},
				{id:"LeftMenu50",title:"Dictamenes",svg:"GAVEL",descripcion:"Dictamen acusatorio",page:"ee"},
				{id:"LeftMenu60",title:"Sumarios",svg:"SUMMARIZE",descripcion:"Sumarios",page:"abmSumarios"},
				{id:"LeftMenu70",title:"Deudores",svg:"REQUEST_QUOTE",descripcion:"Consulta de deudores",page:"ee"},
				{id:"LeftMenu80",title:"DIPE/PPI",svg:"SHIELD_QUESTION",descripcion:"Consulta de DIPE/PPI",page:"abmFiscalizacion"},
				{id:"LeftMenu90",title:"Convenios de pagos",svg:"HANDSHAKE",descripcion:"Convenios de pago",page:"ee"},
				{id:"LeftMenu100",title:"Generacion",svg:"SHOPPING_BAG_SPEED",descripcion:"Generación Transacciones",page:"ee"},
				{id:"LeftMenu110",title:"Inscripciones",svg:"CORPORATE_FARE",descripcion:"Empresas No Inscriptas",page:"ee"},
				{id:"LeftMenu120",title:"Listados",svg:"LIST",descripcion:"Listados",page:"filtro"},
			]},
			{id:"LeftMenu130",title:"Cobranzas",svg:"PAY",descripcion:"Cobranzas",page:"ee",sub:null},
			{id:"LeftMenu140",title:"Auditorias",svg:"CONTENT_PASTE_SEARCH",descripcion:"Auditoria",page:"filtro",sub:null},
			
		]
	}

	static get styles() {
		return css`
			:host {
				position: absolute;
				top:0;
				bottom:0;
				left:0;
				display: grid;
				width:8rem;
				height:100vh;
				z-index: 10000;
			}
			:host([hidden]) {
				display: none;
			}
			:host::-webkit-scrollbar {
				display: none;
			}
			#div-menu-completo{
				position: absolute;
				display: grid;
				top:0;
				left:0;
				right:0;
				bottom:0;
				background-color: var(--primario-10);
				color: var(--on-formulario);
				border-right: solid 1px var(--on-formulario);
				padding: 0rem;
				grid-gap: 0rem;
				grid-auto-flow: row;
				align-content: start;
			}
			#div-titulo{
				position:relative;
				display:grid;
				align-content: flex-start;
    			justify-content: flex-start;
				box-sizing: border-box;
				padding: .5rem 0 0 1rem;
				grid-template-columns:2fr 1fr;
			}
			#div-titulo-imagen{
				width:2.5rem;
				height:auto;
			}
			#div-titulo-svg{
				display:grid;
				align-self: flex-start;
			}
			#version {
				display: grid;
				position: relative;
				color: var(--o-formulario);
        		font-size: var(--font-bajada-size);
				font-weight: 400;
       			padding-left:1rem;
			}
			#svg_menu_close{
				cursor: pointer;
				width:1.8rem;
				height:auto;
			}
			#div-cuerpo{
				position:relative;
				display:grid;
				width:100%;
				grid-auto-flow: row;
				margin:2rem 0 ;
				align-content: flex-start;
    			justify-items: left;
				gap:0;
				/* font-size:var(--font-header-h2-size); */
				font-size:20px;
				overflow-y: auto;
				color: var(--titulo);
			}
			#div-cuerpo::-webkit-scrollbar {
				display: none;
			}
			#div-cuerpo-linea{
				position:relative;
				display:grid;
				width:100%;
				height:100%;
				grid-template-columns : 1.5rem 1fr;				
				align-items: center;
				column-gap: .2rem;
				padding: .2rem 0;
				box-sizing:border-box;
				cursor: pointer;
			}
			#div-cuerpo-linea:hover {
				background-color: var(--formulario-disabled);
			}
			#div-cuerpo-linea[seleccionado],
			#div-cuerpo-sub-linea[seleccionado]{
				background-color: var(--seleccion);
			}
			#div-cuerpo-linea-svg{
				box-sizing: border-box;
				padding-left: .2rem;
				white-space: break-spaces;
			}
			#div-cuerpo-linea-descripcion::selection,
			#div-cuerpo-sub-linea-descripcion::selection {
  				background: transparent;
			}
			#div-cuerpo-sub{
				position:relative;
				display:none;
				align-items: flex-start;
				gap: .2rem;
				grid-column-start :1;
				grid-column-end:3;			
				width: 100%;
				box-sizing: border-box;
				background-color: var(--primario-10);
			}
			#div-cuerpo-sub-linea{
				position:relative;
				display:grid;
				grid-template-columns : 2rem 1fr;				
				align-items: center;
				gap: .2rem;
				cursor: pointer;
				font-size:var(--font-bajada-size);	
				/* background-color: var(--formulario); */
				padding: .2rem 0;
				box-sizing:border-box;
			}
			#div-cuerpo-sub-linea:hover {
				background-color: var(--formulario-disabled);
			}
			#div-cuerpo-sub-linea-svg{
				width:1.4rem;
				height:auto;
				padding-left: .6rem;
				white-space: break-spaces;
			}
			#div-menu-reducido{
				position: absolute;
				display: none;
				top:0;
				left:0;
				right:0;
				bottom:0;
				background-color: var(--primario-10);
				color: var(--on-formulario);
				border-right: solid 1px var(--on-formulario);
				padding: 0rem;
				grid-gap: 0rem;
				grid-auto-flow: row;
				align-content: start;
				justify-items: center;
				
			}
			#svg_menu{
				cursor: pointer;
				width:1.8rem;
				height:auto;
			}
		`;
	}
	render() {
		return html`
		<div id="div-menu-completo">
			<div id="div-titulo">
				<div id="div-titulo-imagen">${IMAGES["LOGO"]}</div>
				<div id="div-titulo-svg" @click=${this.cambio}>${SVGS["MENUCLOSE"]}</div>
			</div>
			<div id="version">v.:${__VERSION__}</div>
			<div id="div-cuerpo">
				${this.menu.map((item, index) => {
				return html`
				<div id="div-cuerpo-linea" .item=${item} @click=${this.seleccion} title=${"("+item.id+") "+item.title}>
					<div id="div-cuerpo-linea-svg" >${SVGS[item.svg]}</div>
					<div id="div-cuerpo-linea-descripcion">${item.descripcion}</div>
					<div id="div-cuerpo-sub">
						${item.sub  ? item.sub.map((itemSub, index) => {
						return html`
							<div id="div-cuerpo-sub-linea" .item=${itemSub} @click=${this.seleccion}>
								<div id="div-cuerpo-sub-linea-svg">${SVGS[itemSub.svg]}</div>
								<div id="div-cuerpo-sub-linea-descripcion">${itemSub.descripcion}</div>
							</div>
						`}):""}
					</div>
				</div>
				`})}
			</div>
		</div>
		<div id="div-menu-reducido">
			<div style="height:.45rem"></div>
			<div @click=${this.cambio}>${SVGS["MENU"]}</div>
		</div>


		<abm-ficalizacion-filtro hidden id="filtro"></abm-ficalizacion-filtro>

		`;
	}
	seleccion(e){
		e.stopPropagation();
		let item = e.currentTarget.item;
		if (item.sub || item.sub==""){
			let div = e.currentTarget.children["div-cuerpo-sub"]
			if(div.style.display == "grid"){
				div.style.display = "none"
			}else{
				div.style.display = "grid";
			}
		}else{
			if(item.page=="filtro"){
				this.shadowRoot.getElementById("filtro").hidden=false
			}else if(item.page=="ee"){
				store.dispatch(showAlert("Legeles I.E.R.I.C.", "La opcion seleccionada, no esta implementada"));
				
			}else{
				store.dispatch(goTo(item.page))
			}
			[].forEach.call(this.shadowRoot.querySelectorAll("[seleccionado]"), (element) => {
				element.removeAttribute("seleccionado");
			});
			e.currentTarget.setAttribute("seleccionado", null);
		}
	}
	cambio(){
		let menuCompletoHidden=this.shadowRoot.getElementById("div-menu-completo");
		let menuReducidoHidden=this.shadowRoot.getElementById("div-menu-reducido");
		if(menuCompletoHidden.style.display=="none"){
			this.style.width = anchoMaxino;
			this.ancho=anchoMaxino;
			menuCompletoHidden.style.display="grid";
			menuReducidoHidden.style.display="none";
		}else{
			this.style.width = anchoMinino;
			this.ancho=anchoMinino
			menuReducidoHidden.style.display="grid";			
			menuCompletoHidden.style.display="none";
			//svg.style.rotate="180deg";
		}
		store.dispatch(cambiar_ancho(this.ancho));
		[].forEach.call(this.shadowRoot.querySelectorAll("#svg-left-menu"), (element) => {
			element.style.rotate="180deg";
		});
		this.update();

	}

	stateChanged(state, name) {
	}

	static get properties() {
		return {
			hidden: {
				type: Boolean,
				reflect: true,
			},
			ancho: {
				type: String,
				reflect: true,
			},
		};
	}
}
window.customElements.define("left-menu", leftMenu);
