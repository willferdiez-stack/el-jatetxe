import './RecipeCard.css';

function RecipeCard(props) {

    const receta = props.recetaParaMostrar;

    return (
        <article className="recipe-card">
            <h2>{receta.name}</h2>
            <img src={receta.image} alt={receta.name} />
            <p>Dificultad: {receta.difficulty}</p>
        </article>
    );
}

export default RecipeCard;