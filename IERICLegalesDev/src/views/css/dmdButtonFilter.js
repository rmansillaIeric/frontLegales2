/** @format */

import { css } from "lit";

export const dmdButtonFilter = css`
	.dmd-button-filter {
		display: grid;
		align-items: center;
		cursor: pointer;
		width: fit-content;
		border: 0.5px solid var(--borde);
		outline: none;
		padding: 0.4rem 1rem;
		transition-duration: 0.3s;
		background-color: var(--fondo);
	}
	.dmd-button-filter div {
		display: grid;
		grid-template-columns: auto auto;
		grid-gap: 0.3rem;
	}
	.dmd-button-filter[sombra] {
		box-shadow: 0 3px 6px 0 var(--primario);
	}
	.dmd-button-filter[bordeRedondo] {
		border-radius: 0.2rem;
	}
	.dmd-button-filter label {
		align-self: center;
		transition-duration: 0.3s;
		font-size: var(--font-bajada-size);
		font-weight: var(--font-bajada-weight);
	}
	.dmd-button-filter svg {
		width: var(--font-bajada-size);
		height: var(--font-bajada-size);
		align-self: center;
		transition-duration: 0.3s;
	}
	/* ------ Boton normal ------ */
	.dmd-button-filter[normal] {
		background-color: var(--on-secundario:);
		color: var(--on-terciario-bajada);
	}
	/* .dmd-button-filter[normal]:hover {
		background-color: var(--terciario);
		color: var(--on-terciario);
	} */
	.dmd-button-filter[normal]:active {
		background-color: var(--terciario);
		transform: scale(1.2);
	}
	.dmd-button-filter[normal][apagado] {
		opacity: 0.8;
		background-color: var(--on-formulario-disabled);
		cursor: not-allowed;
		pointer-events: none;
	}
	.dmd-button-filter[normal] svg {
		fill: var(--terciario);
	}
	/* .dmd-button-filter[normal]:hover svg {
		fill: var(--primario);
	} */

	/* ------ Boton soloTexto ------ */
	.dmd-button-filter[soloTexto] {
		background-color: transparent;
		color: var(--primario);
	}
/* 	.dmd-button-filter[soloTexto]:hover {
		color: var(--terciario);
	} */
	.dmd-button-filter[soloTexto]:active {
		color: var(--primario);
		transform: scale(1.2);
	}
	.dmd-button-filter[soloTexto][apagado] {
		opacity: 0.8;
		color: var(--primario-bajada);
		cursor: not-allowed;
		pointer-events: none;
	}
	.dmd-button-filter[soloTexto] svg {
		fill: var(--primario);
	}
	/* .dmd-button-filter[soloTexto]:hover svg {
		fill: var(--terciario);
	} */
	/* ------ Boton conBorde ------ */
	.dmd-button-filter[conBorde] {
		color: var(--primario);
		background-color: transparent;
		border: 1px solid var(--primario);
	}
	/* .dmd-button-filter[conBorde]:hover {
		background-color: var(--terciario);
	} */
	.dmd-button-filter[conBorde]:active {
		background-color: transparent;
		transform: scale(1.2);
	}
	.dmd-button-filter[conBorde][apagado] {
		opacity: 0.8;
		background-color: var(--on-primario-bajada);
		cursor: not-allowed;
		pointer-events: none;
	}
	.dmd-button-filter[conBorde] svg {
		fill: var(--primario);
	}
	.dmd-button-filter[disabled] {
		border: 1px solid hsl(var(--fondo1), var(--fondo2), calc(var(--fondo3) - 6%));
		background-color: hsl(var(--fondo1), var(--fondo2), calc(var(--fondo3) - 6%));
		color: hsl(var(--fondo1), var(--fondo2), calc(var(--fondo3) - 20%));
	}
	.dmd-button-filter[disabled]:active {
		transform: scale(1);
	}
	/* .dmd-button-filter[disabled]:hover {
		background-color: hsl(var(--fondo1), var(--fondo2), calc(var(--fondo3) - 6%));
		color: hsl(var(--fondo1), var(--fondo2), calc(var(--fondo3) - 20%));
	} */
`;

/*
	Como Usarlo 
	--Importarlo
	import { dmdButton } from "../css/dmdButton";
	---------------------------------------------------
	--Cargarlo
	${dmdButton}
	---------------------------------------------------
	--Atributos
	sombra: Agrega sombra a los botones.
	bordeRedondo: Redondea los bordes
	--HTML en el Render  
	<button normal sombra bordeRedondo @click="${this.poner}">Mostrar Error</button>
	<button soloTexto @click="${this.sacar}">Sacar Error</button>
	<button conBorde bordeRedondo @click="${this.poner}">Presionar</button>
	---------------------------------------------------
	-- colores usados
		--color-primario
		--color-destacado
	---------------------------------------------------
	-- fuente
		--font-bajada-size
*/
