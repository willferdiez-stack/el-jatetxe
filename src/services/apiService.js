const API_URL = "https://dummyjson.com/recipes";

async function fetchRecipes(senalDeCancelacion) {
    try {
        const result = await fetch(API_URL, { signal: senalDeCancelacion });

        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }

        const data = await result.json();
        console.log(data);

        return data.recipes;

    } catch (e) {
        console.error(e);
        throw e;
    }
}

export { fetchRecipes };