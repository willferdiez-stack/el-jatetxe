import './RecipeCard.css';
import { Link } from 'react-router';

function RecipeCard(props) {

    const receta = props.recetaParaMostrar;
    const direccionReceta = "/recetas/" + receta.id;

    return (
        <article className="recipe-card">
            <h2>{receta.name}</h2>
            <img src={receta.image} alt={receta.name} />
            <p>Dificultad: {receta.difficulty}</p>
            <Link to={direccionReceta}>Ver receta</Link>
        </article>
    );
}

export default RecipeCard;