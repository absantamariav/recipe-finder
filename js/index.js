import { selectCategorias } from "./selectores.js";
import { seleccionarCategoria, obtenerCategorias } from "./funciones.js";

document.addEventListener('DOMContentLoaded', iniciarApp);

function iniciarApp() {

    selectCategorias.addEventListener('change', seleccionarCategoria);
    obtenerCategorias();
}