import { LitElement, html, css } from 'lit';
import { store } from '../../../../redux/store';
import { connect } from '@brunomon/helpers/connect';
import { dmdButton } from '../../../css/dmdButton';
import { dmdInput } from '../../../css/dmdInput';
import { dmdSelect } from '../../../css/dmdSelect';
import { showWarning,showConfirm } from '../../../../redux/ui/actions';
import { validarFiltroFecha } from './FechaValidaciones';

export class FechaFiltro extends connect(store)(LitElement) {
  constructor() {
    super();
    this.filters = [{ id: 0, fechaId: '0', FechaDesde: '', FechaHasta: '' }];
    this.error = '';
    this.mensajeAlerta = '';
  }

  static get styles() {
    return css`
      ${dmdInput}
      ${dmdSelect}
      ${dmdButton}

      :host {
        display: grid;
        position: relative;
      }
      #div-cuerpo{
        display:grid;
        width: 320px;
        height:auto;
        background-color: var(--fondo);
        font-size: var(--font-header-h1-menos-size);
        justify-content: center;
        align-content: flex-start;
        grid-gap:.2rem;
        padding:.5rem;
        box-sizing: border-box;
        
    }

      #dialogo {
        padding: 0;
        border: 0;
        border-radius: 0.4rem;
        position: fixed;
        z-index: 1000;
        width: 480px;
        height: 240px;
        background-color: var(--fondo);
        border: 0.5px solid var(--borde);
       

      }
      #dialogo::backdrop {
        background-color: transparent;  
      }

      .filtro-container {
        width: 28rem;
        background-color:var(--fondo);
        border-radius: 0.5rem;
        padding: 1rem;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      }

      .filtro-row {
        margin-bottom: 1rem;
      }

      .selector-container {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 15px 12px;
      }

      select {
        width: 50%;
        padding: 0.5rem;
        border-radius: 0.25rem;
        border: 1px solid var(--fondo);
      }

      .remove-btn {
        background: transparent;
        border: none;
        cursor: pointer;
      }

      .fecha-container {
        display: flex;
        gap: 1rem;
        padding-left: 14px;
      }

      input[type="date"] {
        width: 40%;
        padding: 0.5rem;
        border-radius: 0.25rem;
        border: 1px solid var(--fondo);
      }

      .error {
        color: red;
        font-size: 0.875rem;
      }
 
      .div-botones{
        display: grid;
        grid-template-columns:min-content min-content;
        gap:.5rem;
        justify-content: end;
        padding-right:.8rem;
        margin-left: auto;
      }

    `;
  }

  render() {
    return html`
      <dialog id="dialogo">
        <div class="div-cuerpo">
          ${this.filters.map(
      (filter) => html`
              <div class="filtro-row" key="${filter.id}">
                <div class="selector-container">
                  <select
                    @change="${(e) =>
          this.updateFilter(filter.id, 'fechaId', e.target.value)}"
                    .value="${filter.fechaId}"
                  >
                    <option value="0">Selecciona</option>
                    <option value="1">Fecha de fiscalización</option>
                    <option value="2">Fecha de giro</option>
                    <option value="3">Fecha de estado</option>
                  </select>

                  ${this.filters.length > 1
          ? html`
                      `
          : ''}
                </div>

                <div class="fecha-container">
                  <input
                    type="date"
                    @change="${(e) =>
          this.updateFilter(filter.id, 'FechaDesde', e.target.value)}"
                    .value="${filter.FechaDesde}"
                  />
                  <input
                    type="date"
                    @change="${(e) =>
          this.updateFilter(filter.id, 'FechaHasta', e.target.value)}"
                    .value="${filter.FechaHasta}"
                  />
                </div>
              </div>
            `
    )}

          ${this.error ? html`<div class="error">${this.error}</div>` : ''}
          <div class="div-botones">
            <button class="dmd-button" soloTexto @click="${this.cancelar}" >Cancelar</button>
            <button class="dmd-button" normal bordeRedondo @click="${this.handleApply}" >Aplicar</button>
          </div>

          ${this.mensajeAlerta
        ? html`<alert-modal
                .mensaje="${this.mensajeAlerta}"
                @cerrar="${() => {
            this.mensajeAlerta = null;
          }}"
              ></alert-modal>`
        : ''}
        </div>
      </dialog>
    `;
  }

  abrirDialogo() {
    const dialog = this.shadowRoot.getElementById('dialogo');
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    
  }

  updateFilter(id, field, value) {
    this.filters = this.filters.map((f) =>
      f.id === id ? { ...f, [field]: value } : f
    );
    this.requestUpdate();
  }

  addFilter() {
    this.filters = [
      ...this.filters,
      { id: this.filters.length, fechaId: '', FechaDesde: '', FechaHasta: '' },
    ];
    this.requestUpdate();
  }

  removeFilter(id) {
    this.filters = this.filters.filter((f) => f.id !== id);
    this.requestUpdate();
  }

  handleApply() {
    for (const filtro of this.filters) {
    const esValido = validarFiltroFecha(filtro);
    if (!esValido) {
      return;
    }
  }

    const validFilters = this.filters
      .filter((f) => f.fechaId && f.FechaDesde && f.FechaHasta)
      .map((f) => ({
        id: f.id,
        fechaId: f.fechaId,
        type: 'Fecha',
        FechaDesde: f.FechaDesde,
        FechaHasta: f.FechaHasta,
        value: `${f.fechaId}: ${f.FechaDesde} a ${f.FechaHasta}`,
      }));
       console.log("Filtros válidos a aplicar:", validFilters); 

    if (validFilters.length > 0) {
      this.dispatchEvent(
        new CustomEvent('apply', {
          detail: { filters: validFilters },
          bubbles: true,
          composed: true,
        })
      );
      this.cancelar();
    }
  }
getFiltroFecha() {
  // Filtra los filtros que tienen fechaId, FechaDesde y FechaHasta válidos
  const filtrosValidos = this.filters
    .filter(f => f.fechaId && f.FechaDesde && f.FechaHasta)
    .map(f => ({
      FechaId: f.fechaId,
      FechaDesde: f.FechaDesde,
      FechaHasta: f.FechaHasta
    }));

  // Si no hay filtros válidos, devolvemos null
  return filtrosValidos.length ? filtrosValidos : null;
}


  cancelar() {
    const dialog = this.shadowRoot.getElementById('dialogo');
    if (dialog?.open) {
      dialog.close();
    }
    this.filters = [{ id: 0, fechaId: '0', FechaDesde: '', FechaHasta: '' }];
    this.requestUpdate();
    this.dispatchEvent(
      new CustomEvent('cancel', {
        bubbles: true,
        composed: true,
      })
    );
  }

  stateChanged(state, name) {
    if (
      name === 'pageAbmFiscalizacionFiltro/ACEPTAR' ||
      name === 'pageAbmFiscalizacionFiltro/CANCELAR'
    ) {
      this.filters = [{ id: 0, fechaId: '0', FechaDesde: '', FechaHasta: '' }];
      this.requestUpdate();
    }
  }
}

window.customElements.define('fecha-filtro', FechaFiltro);
