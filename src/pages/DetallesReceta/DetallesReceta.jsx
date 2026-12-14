import './DetallesReceta.css';
import { useParams, useOutletContext } from 'react-router';
import { traducirDificultad } from '../../utils/traducciones.js';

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
        return (
            <main className="estado-aplicacion">
                <h2>Receta no disponible</h2>
                <p>No hemos encontrado la receta que buscas.</p>
            </main>
        );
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
        <main className="detalle-receta">

            <h2>{recetaEncontrada.name}</h2>

            <section className="detalle-cabecera">

                <img
                    className="detalle-imagen"
                    src={recetaEncontrada.image}
                    alt={recetaEncontrada.name}
                />

                <div className="detalle-info">

                    <h3>Sobre esta receta</h3>

                    <p>Tipo de cocina: {recetaEncontrada.cuisine}</p>
                    <p>★ {recetaEncontrada.rating} ({recetaEncontrada.reviewCount} valoraciones)</p>
                    <p>Dificultad: {traducirDificultad(recetaEncontrada.difficulty)}</p>
                    <p>Tiempo de preparación: {recetaEncontrada.prepTimeMinutes} minutos</p>
                    <p>Tiempo de cocinado: {recetaEncontrada.cookTimeMinutes} minutos</p>
                    <p>Número de raciones: {recetaEncontrada.servings}</p>
                    <p>Calorías por ración: {recetaEncontrada.caloriesPerServing}</p>

                    <button onClick={cambiarFavorito}>
                        {textoBoton}
                    </button>

                </div>

            </section>

            <section className="detalle-elaboracion">

                <div className="detalle-ingredientes">

                    <h3>Ingredientes</h3>

                    <ul>
                        {listaIngredientes}
                    </ul>

                </div>

                <div className="detalle-instrucciones">

                    <h3>Instrucciones</h3>

                    <ol>
                        {listaInstrucciones}
                    </ol>

                </div>

            </section>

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