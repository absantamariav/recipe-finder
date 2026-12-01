import { selectCategorias, resultado } from "./selectores.js";
import { seleccionarReceta, agregarFavorito, existeFavorito, eliminarFavorito } from "./funciones.js";
import { modal } from "./variables.js";

export default class UI {
    llenarSelectCategorias(categorias) {
        categorias.forEach(categoria => {
            const option = document.createElement('OPTION');
            option.value = categoria.strCategory;
            option.textContent = categoria.strCategory;

            selectCategorias.appendChild(option)
        })
    }

    mostrarRecetas(recetas) {
        this.limpiarHTML(resultado);

        const heading = document.createElement('H2');
        heading.classList.add('text-center', 'text-black', 'my-5');
        heading.textContent = recetas.length ? 'Resultados' : 'No Hay Resultados'
        resultado.appendChild(heading)

        recetas.forEach(receta => {
            const { idMeal, strMeal, strMealThumb } = receta;

            const recetaContenedor = document.createElement('DIV');
            recetaContenedor.classList.add('col-md-4');

            const recetaCard = document.createElement('DIV');
            recetaCard.classList.add('card', 'mb-4');

            const recetaImagen = document.createElement('IMG');
            recetaImagen.classList.add('card-img-top');
            recetaImagen.alt = `Imagen de la receta ${strMeal}`;
            recetaImagen.src = strMealThumb;

            const recetaCardBody = document.createElement('div');
            recetaCardBody.classList.add('card-body')

            const recetaHeading = document.createElement('H3')
            recetaHeading.classList.add('card-title', 'mb-3')
            recetaHeading.textContent = strMeal;

            const recetaButton = document.createElement('BUTTON')
            recetaButton.classList.add('btn', 'btn-danger', 'w-100')
            recetaButton.textContent = 'Ver Receta';
            recetaButton.onclick = function () {
                seleccionarReceta(idMeal);
            }

            recetaCardBody.appendChild(recetaHeading);
            recetaCardBody.appendChild(recetaButton);

            recetaCard.appendChild(recetaImagen);
            recetaCard.appendChild(recetaCardBody);

            recetaContenedor.appendChild(recetaCard);

            resultado.appendChild(recetaContenedor)
        })
    }

    mostrarRecetaModal(receta) {
        // Mostrar imagen y receta
        const { idMeal, strInstructions, strMeal, strMealThumb } = receta;
        const modalTitle = document.querySelector('.modal .modal-title');
        const modalBody = document.querySelector('.modal .modal-body');

        this.limpiarHTML(modalTitle);
        this.limpiarHTML(modalBody);

        modalTitle.textContent = strMeal;
        modalTitle.textContent = strMeal;

        const img = document.createElement('IMG');
        img.classList.add('img-fluid');
        img.src = `${strMealThumb}`;
        img.alt = `receta ${strMeal}`;

        const recetaH3 = document.createElement('H3');
        recetaH3.classList.add('my-3');
        recetaH3.textContent = 'Instrucciones';

        const p = document.createElement('P');
        p.textContent = `${strInstructions}`

        const ingredientesH3 = document.createElement('H3');
        ingredientesH3.classList.add('my-3');
        ingredientesH3.textContent = 'Ingredientes y Cantidades';

        modalBody.appendChild(img);
        modalBody.appendChild(recetaH3);
        modalBody.appendChild(p);
        modalBody.appendChild(ingredientesH3);

        // Listar Ingredientes
        const listGroup = document.createElement('UL')
        listGroup.classList.add('list-group')

        for (let i = 1; i < 20; i++) {
            if (receta[`strIngredient${i}`]) {
                const ingrediente = receta[`strIngredient${i}`];
                const cantidad = receta[`strMeasure${i}`];

                const listaIngredientes = document.createElement('LI');
                listaIngredientes.classList.add('list-group-item')
                listaIngredientes.textContent = `${ingrediente} - ${cantidad}`

                listGroup.appendChild(listaIngredientes)
            }
        }

        modalBody.appendChild(listGroup);

        // Mostrar ventana modal bootstrap
        modal.show();

        // Crear botones de ventana modal
        const modalFooter = document.querySelector('.modal-footer')
        this.limpiarHTML(modalFooter)

        const btnFavorito = document.createElement('BUTTON');
        btnFavorito.classList.add('btn', 'btn-danger', 'col');
        btnFavorito.textContent = existeFavorito(idMeal) ? 'Eliminar Favorito' : 'Guardar Favorito';
        btnFavorito.onclick = () => {
            if (existeFavorito(idMeal)) {
                eliminarFavorito(idMeal);
                btnFavorito.textContent = 'Guardar Favorito';
                this.mostrarToast('Eliminado Correctamente');
            } else {
                agregarFavorito({ idMeal, strMeal, strMealThumb });
                btnFavorito.textContent = 'Eliminar Favorito';
                this.mostrarToast('Agregado Correctamente');
            }
        }

        const btnCerrarModal = document.createElement('BUTTON');
        btnCerrarModal.classList.add('btn', 'btn-secondary', 'col');
        btnCerrarModal.textContent = 'Cerrar';
        btnCerrarModal.onclick = function () {
            modal.hide()
        }

        modalFooter.appendChild(btnFavorito);
        modalFooter.appendChild(btnCerrarModal);
    }

    mostrarToast(mensaje) {
        const toastDiv = document.querySelector('#toast');
        const toastBody = document.querySelector('.toast-body');
        const toast = new bootstrap.Toast(toastDiv);
        toastBody.textContent = mensaje;
        toast.show();
    }

    limpiarHTML(selector) {
        while (selector.firstElementChild) {
            selector.firstElementChild.remove();
        }
    }
}