import './Inicio.css';
import { useOutletContext } from 'react-router';
import RecipeList from '../../components/RecipeList/RecipeList.jsx';

function Inicio() {
    const datosRecibidos = useOutletContext();

    const recetasRecibidas = datosRecibidos.recetas;

    const recetasOrdenadas = [...recetasRecibidas]; //Nuevo array desde el original

    recetasOrdenadas.sort(compararPopularidad);

    const recetasPopulares = recetasOrdenadas.slice(0, 3);

    return (
        <main>
            <h2>¿Qué cocinamos hoy?</h2>
            <p>Descubre nuestras recetas más populares.</p>
            <h2>Mas populares:</h2>
            <RecipeList recetasParaMostrar={recetasPopulares} />
        </main>
    );
}

function compararPopularidad(recetaA, recetaB) {
    return recetaB.reviewCount - recetaA.reviewCount;
}

export default Inicio;