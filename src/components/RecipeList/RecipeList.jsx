import './RecipeList.css';
import RecipeCard from '../RecipeCard/RecipeCard';

function RecipeList(props) {

    // Recuperar las recetas que nos envía App
    const recetasRecibidas = props.recetasParaMostrar;

    // Transformar las recetas en elementos JSX
    const listaRecetas = recetasRecibidas.map(crearElementoReceta);

    // Mostrar los elementos
    return (
        <section className="recipe-list">
            {listaRecetas}
        </section>
    );
}

function crearElementoReceta(receta) {
    return <RecipeCard key={receta.id} recetaParaMostrar={receta} />;
}

export default RecipeList;