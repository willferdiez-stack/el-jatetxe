import { useState, useEffect } from 'react';
import { fetchRecipes } from './services/apiService.js';
import { Outlet } from 'react-router';
import './App.css';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';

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
      <Outlet context={recetas} />
      <Footer />
    </>
  );
}



export default App