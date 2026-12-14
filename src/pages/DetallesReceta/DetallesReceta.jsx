import './DetallesReceta.css';
import { useParams, useOutletContext } from 'react-router';

function DetallesReceta() {

    const parametros = useParams(); //Saca los datos de la receta que hemos pulsado
    const idReceta = Number(parametros.id);

    const datosRecibidos = useOutletContext();

    const recetasRecibidas = datosRecibidos.recetas;
    const favoritosRecibidos = datosRecibidos.favoritos;
    const añadirFavorito = datosRecibidos.añadirFavorito;
    const eliminarFavorito = datosRecibidos.eliminarFavorito;

    function comprobarId(receta) { //El receta que recibe es recetasRecibiddas
        return receta.id === idReceta;
    }

    const recetaEncontrada = recetasRecibidas.find(comprobarId);

    if (!recetaEncontrada) {
        return <p>Receta no disponible.</p>;
    }

    const listaIngredientes = recetaEncontrada.ingredients.map(crearElementoIngrediente); //Esto saca la lista de ingredientes
    const listaInstrucciones = recetaEncontrada.instructions.map(crearElementoInstrucciones); //Esto saca las instrucciones

    function cambiarFavorito() {

        if (esFavorita) {
            eliminarFavorito(idReceta);
        } else {
            añadirFavorito(idReceta);
        }
    }

    const esFavorita = favoritosRecibidos.includes(idReceta);

    let textoBoton = "Añadir a favoritos";

    if (esFavorita) {
        textoBoton = "Eliminar de favoritos";
    }

    return (
        <main>
            <h2>{recetaEncontrada.name}</h2>

            <button onClick={cambiarFavorito}>
                {textoBoton}
            </button>

            <img src={recetaEncontrada.image} alt={recetaEncontrada.name} />
            
            <p>Dificultad: {recetaEncontrada.difficulty}</p>
            <p>Tipo de cocina: {recetaEncontrada.cuisine}</p>
            <p>Valoración: {recetaEncontrada.rating}</p>
            <p>Número de valoraciones: {recetaEncontrada.reviewCount}</p>
            <p>Tiempo de preparación: {recetaEncontrada.prepTimeMinutes} minutos</p>
            <p>Tiempo de cocinado: {recetaEncontrada.cookTimeMinutes} minutos</p>
            <p>Número de raciones: {recetaEncontrada.servings}</p>
            <p>Calorías por ración: {recetaEncontrada.caloriesPerServing}</p>

            <h3>Ingredientes</h3>

            <ul>
                {listaIngredientes}
            </ul>

            <h3>Instrucciones</h3>

            <ol>
                {listaInstrucciones}
            </ol>
        </main>
    );
}

function crearElementoIngrediente(ingrediente) {
    return <li key={ingrediente}>{ingrediente}</li>;
}

function crearElementoInstrucciones(instruccion) {
    return <li key={instruccion}>{instruccion}</li>;
}

export default DetallesReceta;