// components/checkbox.js
import { LitElement, html, css } from 'lit';

class Checkbox extends LitElement {
  static properties = {
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { type: String }
  };

  constructor() {
    super();
    this.checked = false;
    this.disabled = false;
    this.name = '';
  }

  static styles = css`
    input[type="checkbox"] {
      cursor: pointer;
      width: 16px;
      height: 16px;
    }
    input[type="checkbox"]:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  `;

  render() {
    return html`
      <input
        type="checkbox"
        .checked=${this.checked}
        .disabled=${this.disabled}
        name=${this.name}
        @change=${(e) => {
          this.checked = e.target.checked;
          this.dispatchEvent(new CustomEvent('change', {
            detail: { checked: this.checked },
            bubbles: true,
            composed: true
          }));
        }}
      />
    `;
  }
}

customElements.define('lit-checkbox', Checkbox);
