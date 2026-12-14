import './Recetas.css';
import { useOutletContext } from 'react-router';
import RecipeList from '../../components/RecipeList/RecipeList.jsx';
import { useState } from 'react';

function Recetas() {

    const datosRecibidos = useOutletContext();

    const recetasRecibidas = datosRecibidos.recetas;

    const [textoBusqueda, setTextoBusqueda] = useState("");
    const [dificultadSeleccionada, setDificultadSeleccionada] = useState("");
    const [cocinaSeleccionada, setCocinaSeleccionada] = useState("");

    const tiposCocina = [];

    for (const receta of recetasRecibidas) {

        if (!tiposCocina.includes(receta.cuisine)) {
            tiposCocina.push(receta.cuisine);
        }
    }

    tiposCocina.sort();

    const opcionesCocina = tiposCocina.map(crearOpcionCocina);

    function actualizarBusqueda(evento) {
        setTextoBusqueda(evento.target.value);
    }

    function comprobarNombre(receta) {

        const nombreReceta = receta.name.toLowerCase();
        const busqueda = textoBusqueda.toLowerCase();

        return nombreReceta.includes(busqueda);
    }

    function actualizarDificultad(evento) {
        setDificultadSeleccionada(evento.target.value);
    }

    function comprobarDificultad(receta) {

        if (dificultadSeleccionada === "") {
            return true;
        }

        return receta.difficulty === dificultadSeleccionada;
    }

    function actualizarCocina(evento) {
        setCocinaSeleccionada(evento.target.value);
    }

    function comprobarCocina(receta) {

        if (cocinaSeleccionada === "") {
            return true;
        }

        return receta.cuisine === cocinaSeleccionada;
    }

    const recetasPorNombre = recetasRecibidas.filter(comprobarNombre);

    const recetasPorDificultad = recetasPorNombre.filter(comprobarDificultad);

    const recetasFiltradas = recetasPorDificultad.filter(comprobarCocina);

    let mensaje = "";

    if (recetasFiltradas.length === 0) {
        mensaje = "No se han encontrado recetas.";
    }

    return (
        <main>
            <h2>Todas nuestras recetas</h2>
            <p>Encuentra tu próxima receta favorita.</p>

            <div className="filtros-recetas">

                <input
                    type="text"
                    placeholder="Buscar receta..."
                    value={textoBusqueda}
                    onChange={actualizarBusqueda}
                />

                <select
                    value={dificultadSeleccionada}
                    onChange={actualizarDificultad}
                >
                    <option value="">Todas las dificultades</option>
                    <option value="Easy">Fácil</option>
                    <option value="Medium">Media</option>
                    <option value="Hard">Difícil</option>
                </select>

                <select
                    value={cocinaSeleccionada}
                    onChange={actualizarCocina}
                >
                    <option value="">Todos los tipos de cocina</option>
                    {opcionesCocina}
                </select>

            </div>

            <p>Recetas disponibles: {recetasFiltradas.length}</p>

            <p>{mensaje}</p>

            <RecipeList recetasParaMostrar={recetasFiltradas} />
        </main>
    );
}

function crearOpcionCocina(tipoCocina) {
    return <option key={tipoCocina} value={tipoCocina}>{tipoCocina}</option>;
}

export default Recetas;