import { selectCategorias } from "./selectores.js";
import { ui } from "./variables.js";

document.addEventListener('DOMContentLoaded', iniciarApp);

function iniciarApp() {

    selectCategorias.addEventListener('change', seleccionarCategoria);
    obtenerCategorias();

    function obtenerCategorias() {
        const url = 'https://www.themealdb.com/api/json/v1/1/categories.php';
        fetch(url)
            .then(respuesta => respuesta.json())
            .then(resultado => ui.llenarSelectCategorias(resultado.categories))
    }

    function seleccionarCategoria(e) {
        const categoria = e.target.value;
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`

        fetch(url)
            .then(respuesta => respuesta.json())
            .then(resultado => ui.mostrarRecetas(resultado.meals))
    }
}
