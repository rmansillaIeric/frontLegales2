/** @format */

import { css } from "lit";

export const dmdInput = css`
	.dmd-input {
		display: grid;
		position: relative;
		grid-template-rows: .4rem auto .8rem;
		grid-gap: 0rem;
		color: var(--on-aplicacion);
		font-weight: 300;
		align-content: flex-start;
	}
	.dmd-input input,
	.dmd-input textarea {
		padding: 0rem 0.6rem;
		color: var(--on-formulario);
		background-color: var(--fondo);
		border: 1px solid var(--primario);
		font-size: var(--font-bajada-size);
		outline: none;
		border-radius: var(--control-radius);
		transition: all 0.3s ease-in-out;
	}
	.dmd-input input {
		height: 1rem;
	}
	.dmd-input input[disabled],
	.dmd-input textarea[disabled] {
		background-color: var(--formulario-disabled);
		color: var(--on-formulario-disable);
		pointer-events: none;
	}
	.dmd-input[disabled] label {
		opacity:.3
	}	
	.dmd-input input:focus,
	.dmd-input textarea:focus {
		background-color: var(--aplicacion);
		color: var(--on-aplicacion);
		transition: all 0.3s ease-in-out;
	}
	.dmd-input input[type="date"] {
		/* width: 100%; */
	}

	.dmd-input input[error],
	.dmd-input textarea[error] {
		border: 1px solid var(--error);
	}
	.dmd-input label {
		color: var(--on-aplicacion);
		font-size: var(--font-bajada-size);
		font-weight: 500;
		/* padding-left: 0.6rem; */
		transition: all 0.3s ease-in-out;
		align-self: end;
	}
	.dmd-input:focus-within label {
		color: var(--primario);
		transition: all 0.3s ease-in-out;
	}
	.dmd-input div {
		color: var(--error);
		font-size: var(--font-bajada-size);
		font-weight:400;
		display: none;
	}
	.dmd-input input[error] + div,
	.dmd-input textarea[error] + div {
		display: grid;
	}
	::placeholder {
		/* Firefox, Chrome, Opera */
		font-size: var(--font-bajada-size);
		font-weight:400;
		color: var(--on-formulario-bajada);
	}
	.dmd-input span {
		margin-left: 0.5rem;
		font-size: var(--font-bajada-size);
		opacity:.5;
		display: none;
	}
	.dmd-input[helper] span {
		display: grid;
	}
	.dmd-input[helper] input[error] ~ span,
	.dmd-input[helper] textarea[error] ~ span {
		display: none;
	}
	.dmd-input svg {
		display: none;
		position: absolute;
		top: 0.4rem;
		right: 0.1rem;
		height: .8rem;
		width: .8rem;
		transform: translateY(-50%) scale(0.9);
		fill: var(--error);
	}
	.dmd-input input[error] ~ svg,
	.dmd-input textarea[error] ~ svg {
		display: grid;
	}
`;

/*
Como Usarlo 
--Importarlo
import { dmdInput } from "../css/dmdInput";
---------------------------------------------------
--Cargarlo
${dmdInput}
---------------------------------------------------
--HTML en el Render ( Tiene que tener el svg INFO )
--INPUT
<div class="dmd-input" helper>
	<label>Apellido y Nombre</label>
	<input type="text" id="cuatro" autocomplete="off" placeholder="Jose Perez" value="" />
	<div>Debe cargar Nombre</div>
	<span>En centimetros</span>
	${SVGS["INFO"]}
</div>
--TEXTAREA
<div class="dmd-input" helper>
	<label>Apellido y Nombre</label>
	<textarea type="text" id="cinco" placeholder="Jose Perez" value=""></textarea>
	<div>Debe cargar Nombre</div>
	<span>En metros</span>
	${SVGS["INFO"]}
</div>
---------------------------------------------------
-- colores usados
	--color-control-texto
	--color-control-fondo
	--color-error
	--color-primario
---------------------------------------------------
-- fuente
	--font-bajada-size
Como recorrer todos estos input
	[].forEach.call(this.shadowRoot.querySelectorAll("Input"), (element) => {
		element.value="";
	});

Como recorrer todos estos input que estan con error
	[].forEach.call(this.shadowRoot.querySelectorAll("[error]"), (element) => {
		element.removeAttribute("error");
	});

*/
