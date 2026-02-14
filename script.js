const btnNo = document.getElementById('no');
const btnSi = document.getElementById('yes');
const imgGatito = document.getElementById('gif');
const ballonsContainer = document.querySelector('.balloons-container');

let globosActivos = false;
let intervalGlobos;

// Función para crear globos flotantes
function createBalloon() {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    balloon.style.backgroundImage = "url('resources/heart.webm')";
    balloon.style.left = Math.random() * 100 + '%';
    const duration = Math.random() * 3 + 4;
    balloon.style.animationDuration = duration + 's';
    
    ballonsContainer.appendChild(balloon);
    
    // Remover el globo después de que termina la animación
    setTimeout(() => balloon.remove(), duration * 1000);
}

// Array de estados con pregunta, imagen y respuesta
const estados = [
    {
        pregunta: "¿Te gustaría ser mi san valentín?",
        imagen: "resources/cat-heart.gif"
    },
    {
        pregunta: "¿Quisiste decir que Sí, verdad? 😜",
        imagen: "resources/rusure.gif"
    },
    {
        pregunta: "Se te resbaló el dedo, ¿no? 😅",
        imagen: "resources/3shocked-1.gif"
    },
    {
        pregunta: "Nay Voy a llorar 💔",
        imagen: "resources/5.crying.gif"
    },
    {
        pregunta: "Por favorcito mamol 🥺💔",
        imagen: "resources/4.crying.gif"
    }
];

let estadoActual = 0;
let sizeMultiplierNo = 1;
let sizeMultiplierSi = 1;

// Función cuando presionas el botón "No"
btnNo.addEventListener('click', function() {
    sizeMultiplierNo -= 0.15;
    sizeMultiplierSi += 0.15;
    
    // Reducir tamaño del botón "No"
    btnNo.style.transform = `scale(${Math.max(sizeMultiplierNo, 0.2)})`;
    
    // Aumentar tamaño del botón "Sí"
    btnSi.style.transform = `scale(${sizeMultiplierSi})`;
    
    // Cambiar al siguiente estado
    if (estadoActual < estados.length - 1) {
        estadoActual++;
        document.getElementById('text').innerHTML = estados[estadoActual].pregunta;
        imgGatito.src = estados[estadoActual].imagen;
    }
});

// Función para cuando acepta (botón Sí)
btnSi.addEventListener('click', function() {
    // Cambiamos el texto
    document.getElementById('text').innerHTML = "¡Lo sabía! 💕";
    
    // Ocultamos el botón "No"
    btnNo.style.display = 'none';
    
    // Cambiamos la imagen a una más feliz
    imgGatito.src = "resources/idc.gif";
    
    // Cambiamos el botón "Sí"
    btnSi.innerHTML = "Te amo viernecita";
    
    // Mostrar el video de fondo
    const video = document.querySelector('.video-background');
    if (video) {
        video.style.display = 'block';
    }
    
    // Iniciar los globos
    if (!globosActivos) {
        globosActivos = true;
        createBalloon();
        intervalGlobos = setInterval(createBalloon, 500);
    }
});