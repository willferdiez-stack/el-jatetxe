# El Jatetxe

El Jatetxe es una aplicación web para descubrir recetas de cocina de diferentes tipos y dificultades.

Los datos se obtienen de la API pública [DummyJSON Recipes](https://dummyjson.com/recipes) y la interfaz está creada con React y Vite.

## Funcionalidades

- Mostrar las recetas mejor valoradas en la página de inicio.
- Consultar el listado completo de recetas.
- Buscar recetas por nombre.
- Filtrar recetas por dificultad y tipo de cocina.
- Ver los ingredientes, las instrucciones y los datos de cada receta.
- Añadir y eliminar recetas de favoritos.
- Guardar los favoritos en el almacenamiento local del navegador.
- Mostrar estados de carga, error y receta no disponible.

## Tecnologías

- React 19
- React Router
- Vite
- JavaScript
- CSS
- DummyJSON Recipes API

## Requisitos previos

- Node.js
- npm

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone git@github.com:willferdiez-stack/el-jatetxe.git
   cd el-jatetxe
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre la dirección que muestre Vite en la terminal, normalmente `http://localhost:5173`.

## Comandos disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción
npm run preview  # Previsualiza la versión de producción
npm run lint     # Ejecuta ESLint
```

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Página de inicio y recetas populares |
| `/recetas` | Catálogo completo con buscador y filtros |
| `/recetas/:id` | Detalle de una receta |
| `/favoritos` | Recetas marcadas como favoritas |

## API

La aplicación solicita todas las recetas desde:

```text
https://dummyjson.com/recipes?limit=0
```

Si la API no está disponible o no hay conexión, se muestra un mensaje de error. Las solicitudes utilizan `AbortController` para cancelarse si el componente deja de estar montado.

## Estructura del proyecto

```text
src/
├── assets/                 # Recursos gráficos
├── components/             # Componentes reutilizables
│   ├── Footer/
│   ├── Header/
│   ├── RecipeCard/
│   └── RecipeList/
├── pages/                  # Páginas de la aplicación
│   ├── Inicio/
│   ├── Recetas/
│   ├── DetallesReceta/
│   └── Favoritos/
├── services/
│   └── apiService.js       # Peticiones a la API
├── utils/
│   └── traducciones.js     # Traducción de dificultades
├── App.jsx                 # Estado global y diseño común
├── main.jsx                # Punto de entrada
└── router.jsx              # Configuración de rutas
```
