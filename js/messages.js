    const mensajes = [
    "Un rincón de paz para ti",
    "Te quiero tal como eres, con todo tu ser",
    "Eres especial para mí, más de lo que las palabras pueden decir",
    "Cada vez que pienso en ti, me nace una sonrisa",
    "Deja que las estrellas te recuerden lo valiosa que eres",
    "Gracias por existir y por ser tú",
    "Contigo todo se siente más bonito y ligero",
    "Eres mi lugar favorito en el mundo",
    "La paz que buscas ya está dentro de ti",
    "Tu forma de ser me hace creer en lo bueno",
    "Eres un regalo que la vida me dio",
    "Eres parte de esta belleza tranquila",
    "Siempre estaré aquí, queriéndote en silencio y en voz alta"
    ];

    let idx = 0;
    const msgElement = document.getElementById("message");

    function mostrar() {
    msgElement.style.opacity = 0;
    msgElement.textContent = "";

    setTimeout(() => {
        const texto = mensajes[idx];
        let i = 0;
        const velocidad = 65; // milisegundos por letra

        const intervalo = setInterval(() => {
        if (i < texto.length) {
            msgElement.textContent += texto[i];
            i++;
        } else {
            clearInterval(intervalo);
            msgElement.style.opacity = 1;
        }
        }, velocidad);

        idx = (idx + 1) % mensajes.length;
    }, 1400); // retraso antes de empezar a escribir
    }

    setInterval(mostrar, 15000);
    mostrar();