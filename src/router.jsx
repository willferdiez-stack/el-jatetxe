import { createBrowserRouter } from 'react-router';
import App from './App.jsx';
import Inicio from './pages/Inicio/Inicio.jsx';
import Recetas from './pages/Recetas/Recetas.jsx';
import DetallesReceta from './pages/DetallesReceta/DetallesReceta.jsx';
import Favoritos from './pages/Favoritos/Favoritos.jsx';

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Inicio />
            },
            {
                path: "recetas",
                element: <Recetas />
            },
            {
                path: "recetas/:id",
                element: <DetallesReceta />
            },
            {
                path: "favoritos",
                element: <Favoritos />
            }
        ]
    }
]);

export default router;