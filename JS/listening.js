let preguntaActual = 0;

let grupoActual = 0;

let tiempoActual = 1000;

let modo = "preguntas";

let preguntas = [
    {
        numero: 1,
        pregunta: "1.",
        imagen: "p1.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 2,
        pregunta: "2.",
        imagen: "p2.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 3,
        pregunta: "3.",
        imagen: "p3.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 4,
        pregunta: "4.",
        imagen: "p4.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 5,
        pregunta: "5.",
        imagen: "p5.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 6,
        pregunta: "6.",
        imagen: "p6.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 7,
        pregunta: "7.",
        imagen: "p7.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 8,
        pregunta: "8.",
        imagen: "p8.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 9,
        pregunta: "9.",
        imagen: "p9.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 10,
        pregunta: "10.",
        imagen: "p10.png",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 11,
        pregunta: "11.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 12,
        pregunta: "12.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 13,
        pregunta: "13.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 14,
        pregunta: "14.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 15,
        pregunta: "15.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 16,
        pregunta: "16.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 17,
        pregunta: "17.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 18,
        pregunta: "18.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 19,
        pregunta: "19.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 20,
        pregunta: "20.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 21,
        pregunta: "21.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 22,
        pregunta: "22.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 23,
        pregunta: "23.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 24,
        pregunta: "24.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 25,
        pregunta: "25.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 26,
        pregunta: "26.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 27,
        pregunta: "27.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 28,
        pregunta: "28.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 29,
        pregunta: "29.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 30,
        pregunta: "30.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 31,
        pregunta: "31.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 32,
        pregunta: "32.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 33,
        pregunta: "33.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 34,
        pregunta: "34.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 35,
        pregunta: "35.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 36,
        pregunta: "36.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 37,
        pregunta: "37.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 38,
        pregunta: "38.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 39,
        pregunta: "39.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    },

    {
        numero: 40,
        pregunta: "40.",
        opciones: [
            "(A)",
            "(B)",
            "(C)",
            "(D)"
        ]
    }
];

//modo = "grupos";


let grupos = [

    {
        preguntas: [

            {
                numero: 41,
                pregunta: "Pregunta 41",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 42,
                pregunta: "Pregunta 42",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 43,
                pregunta: "Pregunta 43",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 44,
                pregunta: "Pregunta 44",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 45,
                pregunta: "Pregunta 45",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 46,
                pregunta: "Pregunta 46",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 47,
                pregunta: "Pregunta 47",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 48,
                pregunta: "Pregunta 48",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 49,
                pregunta: "Pregunta 49",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 50,
                pregunta: "Pregunta 50",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 51,
                pregunta: "Pregunta 51",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 52,
                pregunta: "Pregunta 52",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 53,
                pregunta: "Pregunta 53",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 54,
                pregunta: "Pregunta 54",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 55,
                pregunta: "Pregunta 55",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 56,
                pregunta: "Pregunta 56",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 57,
                pregunta: "Pregunta 57",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 58,
                pregunta: "Pregunta 58",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 59,
                pregunta: "Pregunta 59",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 60,
                pregunta: "Pregunta 60",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 61,
                pregunta: "Pregunta 61",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 62,
                pregunta: "Pregunta 62",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 63,
                pregunta: "Pregunta 63",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 64,
                pregunta: "Pregunta 64",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 65,
                pregunta: "Pregunta 65",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 66,
                pregunta: "Pregunta 66",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 67,
                pregunta: "Pregunta 67",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 68,
                pregunta: "Pregunta 68",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 69,
                pregunta: "Pregunta 69",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 70,
                pregunta: "Pregunta 70",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 71,
                pregunta: "Pregunta 71",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 72,
                pregunta: "Pregunta 72",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 73,
                pregunta: "Pregunta 73",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 74,
                pregunta: "Pregunta 74",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 75,
                pregunta: "Pregunta 75",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 76,
                pregunta: "Pregunta 76",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 77,
                pregunta: "Pregunta 77",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 78,
                pregunta: "Pregunta 78",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 79,
                pregunta: "Pregunta 79",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 80,
                pregunta: "Pregunta 80",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 81,
                pregunta: "Pregunta 81",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 82,
                pregunta: "Pregunta 82",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 83,
                pregunta: "Pregunta 83",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 84,
                pregunta: "Pregunta 84",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 85,
                pregunta: "Pregunta 85",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 86,
                pregunta: "Pregunta 86",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 87,
                pregunta: "Pregunta 87",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 88,
                pregunta: "Pregunta 88",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 89,
                pregunta: "Pregunta 89",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 90,
                pregunta: "Pregunta 90",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 91,
                pregunta: "Pregunta 91",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 92,
                pregunta: "Pregunta 92",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 93,
                pregunta: "Pregunta 93",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 94,
                pregunta: "Pregunta 94",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 95,
                pregunta: "Pregunta 95",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 96,
                pregunta: "Pregunta 96",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 97,
                pregunta: "Pregunta 97",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    },

    {
        preguntas: [

            {
                numero: 98,
                pregunta: "Pregunta 98",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 99,
                pregunta: "Pregunta 99",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            },

            {
                numero: 100,
                pregunta: "Pregunta 100",
                opciones: [
                    "(A)",
                    "(B)",
                    "(C)",
                    "(D)"
                ]
            }

        ]
    }

];

// Funciones de Visualizacion

function mostrarPregunta() {

    let pregunta = preguntas[preguntaActual];

    ocultarTodasLasPantallas();

    document.getElementById("pregunta").style.display = "block";
    
    let imagen = document.getElementById("imagenPregunta");

    document.getElementById("tituloPregunta").textContent =
        "Pregunta " + pregunta.numero;

    document.getElementById("textoPregunta").textContent =
        pregunta.pregunta;

    document.getElementById("textoA").textContent =
        pregunta.opciones[0];

    document.getElementById("textoB").textContent =
        pregunta.opciones[1];

    document.getElementById("textoC").textContent =
        pregunta.opciones[2];

    document.getElementById("textoD").textContent =
        pregunta.opciones[3];
    
    if (pregunta.imagen) {

    imagen.src = "img/" + pregunta.imagen;

    imagen.style.display = "block";

    } else {

    imagen.style.display = "none";

    }
    // Desmarcar todas las opciones
    document.getElementById("optionA").checked = false;
    document.getElementById("optionB").checked = false;
    document.getElementById("optionC").checked = false;
    document.getElementById("optionD").checked = false;

}

function mostrarGrupoPreguntas() {

    ocultarTodasLasPantallas();

    document.getElementById("grupoPreguntas").style.display = "block";

    let grupo = grupos[grupoActual];

    let p1 = grupo.preguntas[0];

   
    document.getElementById("pregunta41").textContent =
        p1.pregunta;

    document.getElementById("texto41A").textContent =
        p1.opciones[0];

    document.getElementById("texto41B").textContent =
        p1.opciones[1];

    document.getElementById("texto41C").textContent =
        p1.opciones[2];

    document.getElementById("texto41D").textContent =
        p1.opciones[3];

    let p2 = grupo.preguntas[1];

    document.getElementById("pregunta42").textContent =
        p2.pregunta;

    document.getElementById("texto42A").textContent =
        p2.opciones[0];

    document.getElementById("texto42B").textContent =
        p2.opciones[1];

    document.getElementById("texto42C").textContent =
        p2.opciones[2];

    document.getElementById("texto42D").textContent =
        p2.opciones[3];

    let p3 = grupo.preguntas[2];

    document.getElementById("pregunta43").textContent =
        p3.pregunta;

    document.getElementById("texto43A").textContent =
        p3.opciones[0];

    document.getElementById("texto43B").textContent =
        p3.opciones[1];

    document.getElementById("texto43C").textContent =
        p3.opciones[2];

    document.getElementById("texto43D").textContent =
        p3.opciones[3];
    
    let inicio = grupo.preguntas[0].numero;
    let fin = grupo.preguntas[2].numero;

    document.getElementById("tituloGrupo").textContent =
        "Questions " + inicio + " - " + fin;

}

function mostrarInstrucciones() {

    ocultarTodasLasPantallas();
    document.getElementById("instrucciones").style.display = "block";

    tiempoActual = 5000;

    setTimeout(function () {

        tiempoActual = 1000;

        mostrarPregunta();

        iniciarTemporizador(tiempoActual);

    }, tiempoActual);

}

function siguientePregunta() {

    preguntaActual++;

    // Instrucciones después de la pregunta 10
    if (preguntaActual == 10) {

        mostrarInstrucciones();

        return;

    }

    // Pasar a los grupos después de la pregunta 40
        if (preguntaActual == 40) {

        modo = "grupos";
        grupoActual = 0;

        mostrarGrupoPreguntas();
        iniciarTemporizador(tiempoActual);
        return;
    }

    // Seguir mostrando preguntas normales
    mostrarPregunta();

    iniciarTemporizador(tiempoActual);

}

function iniciarTemporizador(tiempo) {

    setTimeout(function () {

        console.log("Modo actual:", modo);

        if (modo == "preguntas") {

            siguientePregunta();

        } else {

            siguienteGrupo();

        }

    }, tiempo);

}

function ocultarTodasLasPantallas() {

    document.getElementById("pregunta").style.display = "none";
    document.getElementById("instrucciones").style.display = "none";
    document.getElementById("grupoPreguntas").style.display = "none";

}

function siguienteGrupo() {

    grupoActual++;

    if (grupoActual < grupos.length) {

        mostrarGrupoPreguntas();

        iniciarTemporizador(tiempoActual);

    } else {

        window.location.href = "reading.php";

    }

}


// Instrucciones de iniciar examen

mostrarPregunta();

iniciarTemporizador(tiempoActual);

//mostrarGrupoPreguntas();