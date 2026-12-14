import { useState, useEffect } from 'react';
import { fetchRecipes } from './services/apiService.js';
import { Outlet } from 'react-router';
import './App.css';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
  const [recetas, setRecetas] = useState([]);
  const [favoritos, setFavoritos] = useState(recuperarFavoritos);
  const [cargando, setCargando] = useState(true);
  const [errorConexion, setErrorConexion] = useState(false);

  useEffect(() => {

    const controlador = new AbortController();

    async function cargarRecetas() {
      try {
        const recetasRecibidas = await fetchRecipes(controlador.signal);
        setRecetas(recetasRecibidas);

        setCargando(false);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
          setCargando(false);
          setErrorConexion(true);
        }
      }
    }

    cargarRecetas();

    return () => controlador.abort();

  }, []);

  useEffect(function guardarFavoritos() {

    const favoritosEnTexto = JSON.stringify(favoritos);

    localStorage.setItem("favoritos", favoritosEnTexto);

  }, [favoritos]);

  function añadirFavorito(idReceta) {

    if (!favoritos.includes(idReceta)) {

      const nuevosFavoritos = [...favoritos];

      nuevosFavoritos.push(idReceta);

      setFavoritos(nuevosFavoritos);
    }
  }

  function eliminarFavorito(idReceta) {

    function comprobarFavorito(idFavorito) {
      return idFavorito !== idReceta;
    }

    const nuevosFavoritos = favoritos.filter(comprobarFavorito);

    setFavoritos(nuevosFavoritos);
  }

  const datosCompartidos = {
    recetas: recetas,
    favoritos: favoritos,
    añadirFavorito: añadirFavorito,
    eliminarFavorito: eliminarFavorito
  };

  if (cargando) {
    return (
      <>
        <Header />
        <main className="estado-aplicacion">
          <h2>Cargando recetas...</h2>
          <p>Estamos preparando algo delicioso.</p>
        </main>
        <Footer />
      </>
    );
  }

  if (errorConexion) {
    return (
      <>
        <Header />
        <main className="estado-aplicacion">
          <h2>¡Algo se nos ha quemado!</h2>
          <p>No se han podido descargar las recetas.</p>
          <p>Comprueba tu conexión a Internet e inténtalo de nuevo.</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Outlet context={datosCompartidos} />
      <Footer />
    </>
  );
}

function recuperarFavoritos() {

  const favoritosGuardados = localStorage.getItem("favoritos");

  if (favoritosGuardados === null) {
    return [];
  }

  return JSON.parse(favoritosGuardados);
}

export default App