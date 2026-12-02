import { ui } from "./variables.js";
import { resultado } from "./selectores.js";

export function obtenerCategorias() {
    const url = 'https://www.themealdb.com/api/json/v1/1/categories.php';
    fetch(url)
        .then(respuesta => respuesta.json())
        .then(resultado => ui.llenarSelectCategorias(resultado.categories))
}

export function seleccionarCategoria(e) {
    const categoria = e.target.value;
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(resultado => ui.mostrarRecetas(resultado.meals, seleccionarReceta))
}

export function seleccionarReceta(idMeal) {
    const url = `https://themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
    fetch(url)
        .then(respuesta => respuesta.json())
        .then(resultado => ui.mostrarRecetaModal(resultado.meals[0], existeFavorito, eliminarFavorito, agregarFavorito))
}

export function agregarFavorito(receta) {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    const existe = favoritos.some(favorito => favorito.idMeal === receta.idMeal);

    if (!existe) {
        favoritos.push(receta);
        localStorage.setItem('favoritos', JSON.stringify(favoritos));
        // (...favoritos, receta); lo mismo.
    }
}

export function eliminarFavorito(idMeal) {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    const nuevosFavoritos = favoritos.filter(favorito => favorito.idMeal !== idMeal);
    localStorage.setItem('favoritos', JSON.stringify(nuevosFavoritos));
}

export function existeFavorito(idMeal) {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    return favoritos.some(favorito => favorito.idMeal === idMeal);
}

export function obtenerFavoritos() {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    if (favoritos.length) {
        ui.mostrarRecetas(favoritos, seleccionarReceta);
        return
    } else {
        const noFavoritos = document.createElement('P');
        noFavoritos.textContent = 'No Hay Favoritos Aún';
        noFavoritos.classList.add('fs-4', 'text-center', 'font-bold', 'mr-5');
        resultado.appendChild(noFavoritos);
    }
}