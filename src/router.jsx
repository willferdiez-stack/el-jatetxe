import { createBrowserRouter } from 'react-router';
import App from './App.jsx';
import Inicio from './pages/Inicio/Inicio.jsx';
import Recetas from './pages/Recetas/Recetas.jsx';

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
            }
        ]
    }
]);

export default router;