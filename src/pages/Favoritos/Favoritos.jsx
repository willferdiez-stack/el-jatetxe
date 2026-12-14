import './Favoritos.css';
import { useOutletContext } from 'react-router';
import RecipeList from '../../components/RecipeList/RecipeList.jsx';

function Favoritos() {

    const datosRecibidos = useOutletContext();

    const recetasRecibidas = datosRecibidos.recetas;
    const favoritosRecibidos = datosRecibidos.favoritos;

    function comprobarFavorito(receta) {
        return favoritosRecibidos.includes(receta.id);
    }

    const recetasFavoritas = recetasRecibidas.filter(comprobarFavorito);

    let mensaje = "";

    if (recetasFavoritas.length === 0) {
        mensaje = "Aún no has guardado favoritos.";
    }

    return (
        <main className="favoritos">
            <h2>Mis recetas favoritas</h2>
            <p>Aquí encontrarás todas tus recetas guardadas.</p>

            <p>Recetas guardadas: {recetasFavoritas.length}</p>

            <p>{mensaje}</p>

            <RecipeList recetasParaMostrar={recetasFavoritas} />
        </main>
    );
}

export default Favoritos;