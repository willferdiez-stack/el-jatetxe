import { useState, useEffect } from 'react';
import { fetchRecipes } from './services/apiService.js';
import './App.css';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
  const [recetas, setRecetas] = useState([]);

  useEffect(() => {

    const controlador = new AbortController();

    async function cargarRecetas() {
      const recetasRecibidas = await fetchRecipes(controlador.signal);
      setRecetas(recetasRecibidas);
    }

    cargarRecetas();

    return () => controlador.abort();

  }, []);

  return (
    <>
      <Header />
      <p>¿Qué cocinamos hoy?</p>
      <p> Recetas dispinibles: {recetas.length}</p>
      <Footer />
    </>
  )
}

export default App