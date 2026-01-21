/** @format */

import { css } from "lit";

export const dmdPassword = css`
	.dmd-password {
		display: grid;
		position: relative;
		grid-template-rows: .8rem auto .8rem;
		grid-gap: 0rem;
		color: var(--on-aplicacion);
		font-weight: 300;
		align-content: flex-start;
	}
	.dmd-password input {
		padding: 0rem 0.6rem;
		color: var(--on-formulario);
		background-color: var(--formulario);
		border: 1px solid var(--primario);
		font-size: var(--font-bajada-size);
		outline: none;		
		border-radius: var(--control-radius);
		transition: all 0.3s ease-in-out;
	}
	.dmd-password input {
		height: 1.3rem;
	/*
		background: url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjxzdmcgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDQ4IDQ4IiB3aWR0aD0iNDgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0OHY0OGgtNDh6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTI0IDljLTEwIDAtMTguNTQgNi4yMi0yMiAxNSAzLjQ2IDguNzggMTIgMTUgMjIgMTUgMTAuMDEgMCAxOC41NC02LjIyIDIyLTE1LTMuNDYtOC43OC0xMS45OS0xNS0yMi0xNXptMCAyNWMtNS41MiAwLTEwLTQuNDgtMTAtMTBzNC40OC0xMCAxMC0xMCAxMCA0LjQ4IDEwIDEwLTQuNDggMTAtMTAgMTB6bTAtMTZjLTMuMzEgMC02IDIuNjktNiA2czIuNjkgNiA2IDYgNi0yLjY5IDYtNi0yLjY5LTYtNi02eiIvPjwvc3ZnPg==) no-repeat 99% 50%;
		background-size: contain;
		background-color: var(--formulario);
		background-size: 1rem 1rem;
	*/
	}
	.svg-ojo {
		position: absolute;
		right: .5rem;
		top: 1rem;
		width: 1rem;
		height: 1rem;
	}
	.dmd-password input[disabled] {
		background-color: var(--formulario-disabled);
		color: var(--on-formulario-disable);
	}
	.dmd-password input:focus {
		background-color: var(--aplicacion);
		color: var(--on-aplicacion);
		transition: all 0.3s ease-in-out;
	}
	.dmd-password input[type="date"] {
		/* width: 100%; */
	}

	.dmd-password input[error] {
		border: 1px solid var(--error);
	}
	.dmd-password label {
		color: var(--on-aplicacion);
		font-size: var(--font-bajada-size);
		font-weight: 700;
		padding-left: 0.6rem;
		transition: all 0.3s ease-in-out;
		align-self: end;
	}
	.dmd-password:focus-within label {
		color: var(--primario);
		transition: all 0.3s ease-in-out;
	}
	.dmd-password div {
		color: var(--error);
		font-size: var(--font-bajada-size);
		font-weight:400;
		display: none;
	}
	.dmd-password input[error] + div {
		display: grid;
	}
	::placeholder {
		/* Firefox, Chrome, Opera */
		font-size: var(--font-bajada-size);
		font-weight:400;
		color: var(--on-formulario-bajada);
	}
	.dmd-password span {
		margin-left: 0.5rem;
		font-size: var(--font-bajada-size);
		opacity:.5;
		display: none;
	}
	.dmd-password[helper] span {
		display: grid;
	}
	.dmd-password[helper] input[error] ~ span {
		display: none;
	}
	.dmd-password .svg-error {
		display: none;
		position: absolute;
		top: 0.4rem;
		right: 0.1rem;
		height: .8rem;
		width: .8rem;
		transform: translateY(-50%) scale(0.9);
		fill: var(--error);
	}
	.dmd-password input[error] ~ .svg-error {
		display: grid;
	}
	.dmd-password .svg-ojo[hidden]{
		display:none;
	}
`;

/*
Como Usarlo 
--Importarlo
import { dmdSelect } from "../css/dmdSelect";
---------------------------------------------------
--Cargarlo
${dmdSelect}
---------------------------------------------------
--HTML en el Render ( Tiene que tener el svg INFO )
--INPUT
<div id="div_clave" class="dmd-password" helper>
	<label>Contraseña</label>
	<input type="password" id="IDDELINPUT"  class="dmdpasswordinput" value="" />
	<div>Falta su Contraseña</div>
	<span>Debe ingresar su Contraseña</span>
	<svg class="svg-error" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="24" height="24" viewBox="0 0 24 24"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12C2,17.52 6.48,22 12,22C17.52,22 22,17.52 22,12C22,6.48 17.52,2 12,2M12,20C7.58,20 4,16.42 4,12C4,7.58 7.58,4 12,4C16.42,4 20,7.58 20,12C20,16.42 16.42,20 12,20Z" /></svg>
	<svg class="svg-ojo" @click="${this.dmdPassword}" id="Layer_1" data-name="Layer 1" width="25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><title>eye-glyph</title><path d="M320,256a64,64,0,1,1-64-64A64.07,64.07,0,0,1,320,256Zm189.81,9.42C460.86,364.89,363.6,426.67,256,426.67S51.14,364.89,2.19,265.42a21.33,21.33,0,0,1,0-18.83C51.14,147.11,148.4,85.33,256,85.33s204.86,61.78,253.81,161.25A21.33,21.33,0,0,1,509.81,265.42ZM362.67,256A106.67,106.67,0,1,0,256,362.67,106.79,106.79,0,0,0,362.67,256Z"/></svg>
	<svg class="svg-ojo" @click="${this.dmdPassword}" hidden id="Layer_2" data-name="Layer 2" width="25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><title>eye-disabled-glyph</title><path d="M409.84,132.33l95.91-95.91A21.33,21.33,0,1,0,475.58,6.25L6.25,475.58a21.33,21.33,0,1,0,30.17,30.17L140.77,401.4A275.84,275.84,0,0,0,256,426.67c107.6,0,204.85-61.78,253.81-161.25a21.33,21.33,0,0,0,0-18.83A291,291,0,0,0,409.84,132.33ZM256,362.67a105.78,105.78,0,0,1-58.7-17.8l31.21-31.21A63.29,63.29,0,0,0,256,320a64.07,64.07,0,0,0,64-64,63.28,63.28,0,0,0-6.34-27.49l31.21-31.21A106.45,106.45,0,0,1,256,362.67ZM2.19,265.42a21.33,21.33,0,0,1,0-18.83C51.15,147.11,148.4,85.33,256,85.33a277,277,0,0,1,70.4,9.22l-55.88,55.88A105.9,105.9,0,0,0,150.44,270.52L67.88,353.08A295.2,295.2,0,0,1,2.19,265.42Z"/></svg>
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

-- JavaScript
	dmdPassword() {
		var x = this.shadowRoot.getElementById("IDDELINPUT");
		var l1 = this.shadowRoot.getElementById("Layer_1");
		var l2 = this.shadowRoot.getElementById("Layer_2");
		if (x.type === "password") {
		  x.type = "text";
		  l1.setAttribute('hidden', "");
		  l2.removeAttribute('hidden');
		} else {
		  x.type = "password";
		  l1.removeAttribute('hidden');
		  l2.setAttribute('hidden', "");
		}
	}

*/
