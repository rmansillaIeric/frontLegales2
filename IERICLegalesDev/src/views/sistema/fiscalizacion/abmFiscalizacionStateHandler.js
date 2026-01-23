import { isInLayout } from "../../../redux/screens/screenLayouts";
import { store } from "../../../redux/store"; 
import { showWarning, showConfirm } from "../../../redux/ui/actions"; 


export function handleFiscalizacionState(component, state, name) {
    if (name == "screen.timeStamp" || name == "ui.media.timeStamp") {
        component.mediaSize = state.ui.media.size;
        component.hidden = true;
        component.current = state.screen.name;
        const haveBodyArea = isInLayout(state, component.area);
        const SeMuestraEnUnasDeEstasPantallas = "-abmFiscalizacion-".indexOf("-" + state.screen.name + "-") != -1;
        if (haveBodyArea && SeMuestraEnUnasDeEstasPantallas) {
            component.hidden = false;
            if (!component.dataSource || component.dataSource.length === 0) {
                component.dataSource = component.dato;
                component.grid = [...component.dataSource];
            }
            component.updateComplete.then(() => {
                component._buscarDmdGrid();
            });
        }
    }

    if (name == "referidos.timeStamp") {
        component.dataSource = state.referidos.entities.referidos;
        const tituloGrilla = component.shadowRoot.getElementById("tituloGrilla");
        if (tituloGrilla) {
            tituloGrilla.textContent = state.usuarios.logueo.entities.apellidoNombre + " " + state.referidos.entities.noVotaron + "/" + state.referidos.entities.total;
        }
        component._buscarDmdGrid();
    }

    if (name == "referidos.errorTimeStamp") {
        store.dispatch(showWarning("Error", "No se pudo acceder a los datos, verifique su conexion", "fondoAmarillo", 4000));
    }

    if (name === "pageAbmFiscalizacionFiltro.aceptar.timeStamp") {
        const dataFiltrada = state.pageAbmFiscalizacionFiltro?.aceptar?.item;
        if (!Array.isArray(dataFiltrada)) return;
        component.dataSource = [...dataFiltrada];
        component.paginaActual = 1;
        component._actualizarPaginado();
    }

    if (name === "pageAbmFiscalizacionFiltro.limpiar.timeStamp") {
        component.dataSource = [...component.dataOriginal];
        component.grid = [...component.dataOriginal];
        component.item = null;
        const obtener = component.shadowRoot.getElementById("obtener-legajos");
        if (obtener) obtener.refresh();
    }

    if (name == "pageAbmFiscalizacion.exportarExcelOk.timeStamp") {
        if (!component.grid || component.grid.length === 0) return;
        let csv = '';
        let headers = Object.keys(component.grid[0]);
        csv += headers.join(';') + '\n';
        component.grid.forEach(function (row) {
            let data = headers.map(header => row[header]).join(';');
            csv += data + '\n';
        });
        let hiddenElement = document.createElement('a');
        hiddenElement.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);
        hiddenElement.target = '_blank';
        hiddenElement.download = 'Fiscalizacion.csv';
        hiddenElement.click();
    }
}
