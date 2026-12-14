import './RecipeCard.css';
import { Link } from 'react-router';
import { traducirDificultad } from '../../utils/traducciones.js';

function RecipeCard(props) {

    const receta = props.recetaParaMostrar;
    const direccionReceta = "/recetas/" + receta.id;
    const tiempoTotal = receta.prepTimeMinutes + receta.cookTimeMinutes;

    return (
        <article className="recipe-card">

            <img
                src={receta.image}
                alt={receta.name}
                loading="lazy"
            />

            <div className="recipe-card-info">

                <h2>{receta.name}</h2>

                <p className="recipe-card-cocina">{receta.cuisine}</p>

                <p>★ {receta.rating} ({receta.reviewCount} valoraciones)</p>

                <p>Tiempo total: {tiempoTotal} minutos</p>

                <p>Dificultad: {traducirDificultad(receta.difficulty)}</p>

            </div>

            <Link to={direccionReceta}>Ver receta</Link>

        </article>
    );
}

export default RecipeCard;