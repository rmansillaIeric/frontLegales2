import { css } from "lit";

export const dmdGridThemeNormal = css`
	*[hidden] {
		display: none;
	}
	.dmd-grid {
		border: 1px solid var(--formulario);
		user-select: none; /* Chrome */
		-webkit-touch-callout: none; /* iOS Safari */
		-webkit-user-select: none; /* Safari */
	}
	.dmd-grid-cabecera {
		background: var(--primario);
		color: var(--on-primario);
		font-size: 0.8rem;
		-webkit-box-shadow: 1px 1px 11px 1px rgba(0, 0, 0, 0.27);
		box-shadow: 1px 1px 11px 1px rgba(0, 0, 0, 0.27);
		z-index: 3;
	}
	.dmd-grid-cabecera svg {
		fill: var(--on-primario);
		width: 1.4rem;
		height: 1.4rem;
	}
	.dmd-grid-cuerpo[anchocero] {
		grid-template-columns: 0 1fr;
	}
	.dmd-grid-cuerpo[anchocero] .dmd-grid-menu {
		visibility: hidden;
	}

	.dmd-grid-menu {
		/* background-color: var(--formulario); */
		border-right: 1px solid var(--formulario);
		color: var(--on-formulario);
		width: 100%;
		font-size: 0.56rem;
		-webkit-box-shadow: 6px 0px 19px -4px rgba(0, 0, 0, 0.1);
		box-shadow: 6px 0px 19px -4px rgba(0, 0, 0, 0.1);
		z-index: 2;
	}
	.dmd-grid-menu svg {
		fill: var(--on-formulario);
	}
	.dmd-grid-menu div:hover {
		background-color: var(--primario10);
		color: var(--primario-10);
	}
	.dmd-grid-menu div:hover svg {
		fill: var(--primario-10);
	}
	.dmd-grid-datos {
		background-color: var(--fondo);
	}
	.dmd-grid-datos-titulos {
		background-color: var(--terciario);
		background: var(--aplicacion);
		color: var(--on-terciario);
	}
	.dmd-grid-datos-titulo {
		font-size: 0.6rem;
	}
	.dmd-grid-datos-titulo[dmd-grid-orden],
	.dmd-grid-datos-titulo[dmd-grid-orden] label,
	.dmd-grid-datos-titulo[dmd-grid-orden-ascendente],
	.dmd-grid-datos-titulo[dmd-grid-orden-ascendente] label,
	.dmd-grid-datos-titulo[dmd-grid-orden-descendente],
	.dmd-grid-datos-titulo[dmd-grid-orden-descendente] label {
		cursor: pointer;
	}
	.dmd-grid-datos-titulo[dmd-grid-orden-ascendente],
	.dmd-grid-datos-titulo[dmd-grid-orden-ascendente] label,
	.dmd-grid-datos-titulo[dmd-grid-orden-descendente],
	.dmd-grid-datos-titulo[dmd-grid-orden-descendente] label {
		/* background: var(--terciario-10); */
		color: var(--on-terciario);
	}

	.dmd-grid-datos-registros {
		background-color: var(--fondo);
		color: var(--on-formulario);
		border-top: 1px solid var(--borde);
		border-bottom: 1px solid var(--on-formulario);
		font-size: 0.54rem;
	}
	.dmd-grid-datos-registros:hover {
		background-color: var(--secundario);
		background: var(--seleccion);
		color: var(--on-terciario);
		border-top: 1px solid var(--borde);
		border-bottom: 1px solid var(--borde);
	}
	.dmd-grid-datos-registros[seleccionado] {
		background-color: var(--primario);
		background: var(--borde);
		color: var(--on-terciario);
		border-top: 1px solid var(--borde);
		border-bottom: 1px solid var(--borde);
	}
	.dmd-grid-cabecera-find {
		display: grid;
		position: absolute;
		width: 45%;
		grid-template-columns: 1fr auto auto;
		grid-gap: 0.3rem;
		right: 0.3rem;
		justify-content: right;
		background-color: transparent;
	}
	.dmd-grid-cabecera-find svg {
		background-color: transparent;
		border-radius: 0.4rem;
		width: 1.4rem;
		height: 1.4rem;
	}
	.dmd-grid-cabecera-find input {
		width: 95%;
		border: 1px solid var(--formulario);
		border-radius: 0.4rem;
		font-size: 0.7rem;
		text-decoration: none;
		justify-self: right;
	}
	.dmd-grid-cabecera-find-buscar {
		justify-self: right;
	}
	.dmd-grid-formulario {
		display: grid;
		position: relative;
		box-sizing: border-box;
		padding: 1.5rem 2rem;
		margin-top: .5rem;
		background-color: var(--formulario);
		border-radius: 0.4rem;
		max-height: 60vh;
		width: 60vw;
		-webkit-box-shadow: 1px 1px 11px 1px rgba(0, 0, 0, 0.27);
		box-shadow: 1px 1px 11px 1px rgba(0, 0, 0, 0.27);
		overflow-y: auto;
	}
	.dmd-grid-formulario::-webkit-scrollbar {
		display: none;
	}
	.dmd-grid-formulario label {
		color: var(--on-formulario);
		font-family: var(--font-header-h2-family);
		font-size: var(--font-header-h2-size);
	}
	.dmd-grid-formulario input {
		color: var(--on-formulario);
		font-family: var(--font-label-family);
		font-size: var(--font-label-size);
		font-weight: 600;
	}
`;
