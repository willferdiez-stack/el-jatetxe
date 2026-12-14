import './Inicio.css';
import RecipeList from '../../components/RecipeList/RecipeList.jsx';
import { useOutletContext, Link } from 'react-router';

function Inicio() {
    const datosRecibidos = useOutletContext();

    const recetasRecibidas = datosRecibidos.recetas;

    const recetasOrdenadas = [...recetasRecibidas]; //Nuevo array desde el original

    recetasOrdenadas.sort(compararPopularidad);

    const recetasPopulares = recetasOrdenadas.slice(0, 3);

    return (
        <main className="inicio">

            <section className="inicio-hero">

                <h2>El mundo se cocina en casa.</h2>

                <p>
                    Descubre nuevos sabores, recupera clásicos
                    y encuentra tu próxima receta.
                </p>

                <Link to="/recetas">Explorar recetas</Link>

            </section>

            <section className="inicio-populares">

                <h2>Las más populares</h2>

                <p>Las recetas favoritas de nuestra comunidad.</p>

                <RecipeList recetasParaMostrar={recetasPopulares} />

            </section>

        </main>
    );
}

function compararPopularidad(recetaA, recetaB) {
    return recetaB.reviewCount - recetaA.reviewCount;
}

export default Inicio;