import './Recetas.css';
import { useOutletContext } from 'react-router';

function Recetas() {
    const recetasRecibidas = useOutletContext();

    return (
        <main>
            <h2>Todas nuestras recetas</h2>
            <p>Encuentra tu próxima receta favorita.</p>
        </main>
    );
}

export default Recetas;