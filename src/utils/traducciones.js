function traducirDificultad(dificultad) {

    if (dificultad === "Easy") {
        return "Fácil";
    }

    if (dificultad === "Medium") {
        return "Media";
    }

    if (dificultad === "Hard") {
        return "Difícil";
    }

    return dificultad;
}

export { traducirDificultad };