import { favoritos, selectCategorias } from "./selectores.js";
import { seleccionarCategoria, obtenerCategorias, obtenerFavoritos } from "./funciones.js";

document.addEventListener('DOMContentLoaded', iniciarApp);

function iniciarApp() {
    if (selectCategorias) {
        selectCategorias.addEventListener('change', seleccionarCategoria);
        obtenerCategorias();
    }
    if (favoritos) {
        obtenerFavoritos();
    }
}