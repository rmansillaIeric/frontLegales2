import { store } from "../../../../redux/store";

export function cambioGiro(component, e) {
  //Obtenemos el valor de IdGiro 
  const nuevoGiroId = e.target.value;
  
  const giros = store.getState().giros.all.entities;
  //Buscamos el IdGiro que coincida con el id seleccionado
  const giroSeleccionado = giros.find(g => g.id == nuevoGiroId);
  //obtenemos la descripcion del id seleccionado
  const descripcion = giroSeleccionado?.descripcion ?? "";
  //eliminamos espacios
  const cleanString = str =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  component.mostrarSelectRepresentacion = cleanString(descripcion) === "representacion";
  component.requestUpdate();
}
