import { css } from "lit";

export const accionBloqueada = css`
  .accion-login {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  /* estado bloqueado: solo el SVG se ve gris */
  .accion-login.disabled {
    cursor: not-allowed;
    position: relative; /* importante para los pseudo-elementos */
  }

  /* el SVG se ve grisado pero el hover sigue funcionando */
  .accion-login.disabled svg {
    filter: grayscale(100%);
    pointer-events: auto;
  }

  /* SOLO en hover aparece el círculo rojo */
  .accion-login.disabled:hover::after {
    content: '';
    position: absolute;
    top: -4px;
    right: -4px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid red;
    background: transparent;
    box-sizing: border-box;
  }

  /* línea diagonal */
  .accion-login.disabled:hover::before {
    content: '';
    position: absolute;
    top: -2px;
    right: 2px;
    width: 2px;
    height: 18px;
    background: red;
    transform: rotate(45deg);
  }
`;
