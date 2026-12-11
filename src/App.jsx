import { useState, useEffect } from 'react';
import { fetchRecipes } from './services/apiService.js';
import './App.css';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import RecipeList from './components/RecipeList/RecipeList.jsx';

function App() {
  const [recetas, setRecetas] = useState([]);

  useEffect(() => {

    const controlador = new AbortController();

    async function cargarRecetas() {
      try {
        const recetasRecibidas = await fetchRecipes(controlador.signal);
        setRecetas(recetasRecibidas);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    cargarRecetas();

    return () => controlador.abort();

  }, []);

  return (
    <>
      <Header />
      <p>¿Qué cocinamos hoy?</p>
      <p> Recetas dispinibles: {recetas.length}</p>
      <ul>
        <RecipeList recetasParaMostrar={recetas} />
      </ul>
      <Footer />
    </>
  )
}



export default App