export const FiltroLimpiar = (superClass) => class extends superClass {

    resetFiltro() {
        const root = this.shadowRoot;
        if (!root) return;

        // Limpiar input
        root.querySelectorAll("input").forEach(input => {
            input.value = "";
            input.removeAttribute("readonly");
        });

        // Limpiar select
        root.querySelectorAll("select").forEach(select => {
            select.value = "";
        });

        if ("dis_acta" in this) this.dis_acta = false;
        if ("dis_ieric" in this) this.dis_ieric = false;
        if ("dis_cuit" in this) this.dis_cuit = false;
        if ("dis_grupo1" in this) this.dis_grupo1 = false;

        if ("mostrarSelectRepresentacion" in this) {
            this.mostrarSelectRepresentacion = false;
        }

        if ("appliedFilters" in this) {
            this.appliedFilters = [];
        }
    }
};
