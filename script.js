// sorteo de diseños y pisos del Laberinto
let pisos = ["🟥", "⬛", "🟦"];
let pisosSorteo = Math.floor(Math.random() * pisos.length);
let camino = ["⬜", "🟧", "🟪"];
let caminoSorteo = Math.floor(Math.random() * camino.length);
// Matriz generada para el laberinto
function CrearMatriz(a, b) {
  let matriz = [];
  for (let i = 0; i < a; i++) {
    matriz.push([]);
    for (let j = 0; j < b; j++) matriz[i].push(pisos[pisosSorteo]);
  }
  return matriz;
}
// Multiples variabes para el tamaño de la matriz, las salidas x y y, del jugador, limites etc
let tamañoY = 40;
let tamañoX = 40;
let matriz1 = CrearMatriz(tamañoY, tamañoX);
let salidaVerdaderaY = Math.floor(Math.random() * (40 - 31)) + 31;
let salidaVerdaderaX = Math.floor(Math.random() * (40 - 31)) + 31;
let salidaVerdaderaY1 = Math.floor(Math.random() * (30 - 25)) + 25;
let salidaVerdaderaX1 = Math.floor(Math.random() * (30 - 25)) + 25;
let salidaVerdaderaY2 = Math.floor(Math.random() * (24 - 20)) + 20;
let salidaVerdaderaX2 = Math.floor(Math.random() * (24 - 20)) + 20;
let limitesMatrizY = tamañoY - 1;
let limitesMatrizX = tamañoX - 1;
let jugador = "👨";
let salidafalsaY1 = Math.floor(Math.random() * 40);
let salidafalsaX1 = Math.floor(Math.random() * 40);
let salidafalsaY2 = Math.floor(Math.random() * 40);
let salidafalsaX2 = Math.floor(Math.random() * 40);
let salidafalsaY3 = Math.floor(Math.random() * 40);
let salidafalsaX3 = Math.floor(Math.random() * 40);
let salidafalsaY4 = Math.floor(Math.random() * 40);
let salidafalsaX4 = Math.floor(Math.random() * 40);
let salidafalsaY5 = Math.floor(Math.random() * 40);
let salidafalsaX5 = Math.floor(Math.random() * 40);
let salidafalsaY6 = Math.floor(Math.random() * 40);
let salidafalsaX6 = Math.floor(Math.random() * 40);
let salidafalsaY7 = Math.floor(Math.random() * 40);
let salidafalsaX7 = Math.floor(Math.random() * 40);
let salidafalsaY8 = Math.floor(Math.random() * 40);
let salidafalsaX8 = Math.floor(Math.random() * 40);
// asignar las salidas falsas a la matriz
function agregarSalidasFalsas(matriz) {
  let posicionesFalsas = [
    [salidafalsaY1, salidafalsaX1],
    [salidafalsaY2, salidafalsaX2],
    [salidafalsaY3, salidafalsaX3],
    [salidafalsaY4, salidafalsaX4],
    [salidafalsaY5, salidafalsaX5],
    [salidafalsaY6, salidafalsaX6],
    [salidafalsaY7, salidafalsaX7],
    [salidafalsaY8, salidafalsaX8],
  ];

  for (let eje of posicionesFalsas) {
    matriz[eje[0]][eje[1]] = camino[caminoSorteo];
  }
}
agregarSalidasFalsas(matriz1);
// variables para los ejes que generaran el camino
let ejeY = 0;
let ejeX = 0;
let ejeYs = 0;
let ejeXs = 0;
let ejeYs1 = 0;
let ejeXs1 = 0;
let ejeY1 = 0;
let ejeX1 = 0;
let ejeY2 = 0;
let ejeX2 = 0;
let ejeY3 = 0;
let ejeX3 = 0;
let ejeY4 = 0;
let ejeX4 = 0;
let ejeY5 = 0;
let ejeX5 = 0;
let ejeY6 = 0;
let ejeX6 = 0;
let ejeY7 = 0;
let ejeX7 = 0;
let ejeY8 = 0;
let ejeX8 = 0;

let posY = 0;
let posX = 0;

// Vertical o Horizontal generador de caminos
function salida(ejeXx, ejeYy, limiteX, limiteY) {
  do {
    let hV = Math.floor(Math.random() * 2);

    if (hV === 0 && ejeXx < limiteX) {
      ejeXx++;
    } else if (hV === 1 && ejeYy < limiteY) {
      ejeYy++;
    }

    matriz1[ejeYy][ejeXx] = camino[caminoSorteo];
  } while (ejeYy !== limiteY || ejeXx !== limiteX);
}
if (
  ejeX !== salidaVerdaderaX1 &&
  ejeY !== salidaVerdaderaY1 &&
  ejeX !== salidaVerdaderaX2 &&
  ejeY !== salidaVerdaderaY2
) {
  salida(ejeX, ejeY, salidaVerdaderaX, salidaVerdaderaY);
} else {
  ejeX = ejeX - 1;
  ejeY = ejeY - 1;
}
if (
  ejeXs1 !== salidaVerdaderaX1 &&
  ejeYs1 !== salidaVerdaderaY1 &&
  ejeXs1 !== salidaVerdaderaX &&
  ejeYs1 !== salidaVerdaderaY
) {
  salida(ejeXs1, ejeYs1, salidaVerdaderaX2, salidaVerdaderaY2);
} else {
  ejeXs1 = ejeXs1 - 1;
  ejeYs1 = ejeYs1 - 1;
}
if (
  ejeXs !== salidaVerdaderaX &&
  ejeYs !== salidaVerdaderaY &&
  ejeXs !== salidaVerdaderaX2 &&
  ejeYs !== salidaVerdaderaY2
) {
  salida(ejeXs, ejeYs, salidaVerdaderaX1, salidaVerdaderaY1);
} else {
  ejeXs = ejeXs - 1;
  ejeYs = ejeYs - 1;
}
salida(ejeX1, ejeY1, salidafalsaX1, salidafalsaY1);
salida(ejeX2, ejeY2, salidafalsaX2, salidafalsaY2);
salida(ejeX3, ejeY3, salidafalsaX3, salidafalsaY3);
salida(ejeX4, ejeY4, salidafalsaX4, salidafalsaY4);
salida(ejeX5, ejeY5, salidafalsaX5, salidafalsaY5);
salida(ejeX6, ejeY6, salidafalsaX6, salidafalsaY6);
salida(ejeX7, ejeY7, salidafalsaX7, salidafalsaY7);
salida(ejeX8, ejeY8, salidafalsaX8, salidafalsaY8);
matriz1[salidaVerdaderaY][salidaVerdaderaX] = "✖️";
matriz1[salidaVerdaderaY1][salidaVerdaderaX1] = "❎";
matriz1[salidaVerdaderaY2][salidaVerdaderaX2] = "👌";
let sorteo = ["✖️", "❎", "👌"];
let indiceSorteo = Math.floor(Math.random() * sorteo.length);
let sD = sorteo[indiceSorteo];
let verde = [
  "Soy el color de las hojas y de la clorofila, en el campo y el bosque siempre destila.No soy el fuego ni la sombra de la luna,¿qué color soy, que en la tierra se acuna?",
  "Soy el color de la esmeralda brillante,en la naturaleza soy un viajante.No soy el color del oro ni el del carbón,¿quién soy yo, que traigo frescura y emoción?",
  "Color de los campos y de la selva viva,en la paleta de un pintor soy la alternativa.No soy el carbón ni el oro reluciente,¿qué color soy, que alegra el ambiente?",
  "En la primavera siempre resplandece,entre flores y árboles, mi color aparece.No soy el día ni la oscuridad profunda,¿qué color soy, que en el aire se inunda?",
];
let amarilla = [
  "Soy el color del sol brillante,en los campos de flores soy deslumbrante.No soy el cielo ni la noche oscura,¿qué color soy, que trae dulzura?",
  "En el trigo y el maíz me puedes hallar,en la cáscara de un plátano voy a brillar.No soy la hierba ni el carbón que es gris,¿qué color soy, que siempre es feliz?",
  "Soy el color de la miel y de la mantequilla,en el arcoíris brillo con gran maravilla.No soy el agua ni la sombra que abriga,¿qué color soy, que la luz persigue?",
  "En la primavera me verás en el girasol,color que alegra y que da mucho calor.No soy el verde de los campos de la vida,¿qué color soy, que siempre se anida?",
];
let negro = [
  "Soy el color del carbón y de la noche,en el cielo estrellado, a veces me despoche.No soy el sol ni el día radiante,¿qué color soy, que a veces es angustiante?",
  "En un gato elegante me puedes encontrar,soy el color de la tinta que puedes usar.No soy el oro ni el maíz dorado,¿qué color soy, que es misterioso y amado?",
  "Soy el color de la oscuridad y el silencio,en el arte y la moda soy un buen comienzo.No soy el cielo claro ni el trigo en su esplendor,¿qué color soy, que es símbolo de rigor?",
  "En un traje formal soy la elección,y en las sombras bailo sin restricción.No soy el amarillo ni el verde que da paz,  ¿qué color soy, que siempre es audaz?",
];
let correcta;
if (sD === "✖️") {
  let adivinanza = Math.floor(Math.random() * verde.length);
  correcta = verde[adivinanza];
} else if (sD === "❎") {
  let adivinanza2 = Math.floor(Math.random() * negro.length);
  correcta = negro[adivinanza2];
} else if (sD === "👌") {
  let adivinanza1 = Math.floor(Math.random() * amarilla.length);
  correcta = amarilla[adivinanza1];
}
//HTML- PISTA MULTIPLICACIÓN
let numero = Math.floor(Math.random() * 11);
let numero1 = Math.floor(Math.random() * 11);
document.getElementById("pregunta").textContent = `Pista
¿Cuánto es ${numero} x ${numero1}?`;
function multiplicacion(a, b) {
  return a * b;
}
let guardado = multiplicacion(numero, numero1);
function verificarRespuesta() {
  let responder = parseFloat(document.getElementById("respuesta").value);
  if (responder === guardado) {
    document.getElementById("resultado").textContent = "Correcto";
    document.getElementById("salidaValor").textContent = `${correcta}`;
  } else {
    document.getElementById("resultado").textContent = "Incorrecto";
  }
}

//HTML- GENERAR LABERINTO- SINCRONIZARLO CON CSS - SEGUIMIENTO DEL JUGADOR ZOOM
const sonido1 = new Audio("Old victory sound roblox.mp3");
function actualizarConsola() {
  if (sD === "✖️") {
    if (posY === salidaVerdaderaY && posX === salidaVerdaderaX) {
      sonido1.play();
      function mostrarGanaste() {
        const overlay = document.getElementById("overlay");
        overlay.style.display = "flex"; // Muestra el overlay
      }

      setTimeout(() => {
        mostrarGanaste();
      }, 2000);
      setTimeout(() => {
        location.reload();
      }, 4000);
    }
  }
  if (sD === "❎") {
    if (posY === salidaVerdaderaY1 && posX === salidaVerdaderaX1) {
      sonido1.play();
      function mostrarGanaste() {
        const overlay = document.getElementById("overlay");
        overlay.style.display = "flex";
      }
      setTimeout(() => {
        mostrarGanaste();
      }, 2000);
      setTimeout(() => {
        location.reload();
      }, 4000);
    }
  }
  if (sD === "👌") {
    if (posY === salidaVerdaderaY2 && posX === salidaVerdaderaX2) {
      sonido1.play();
      function mostrarGanaste() {
        const overlay = document.getElementById("overlay");
        overlay.style.display = "flex"; // Muestra el overlay
      }
      setTimeout(() => {
        mostrarGanaste();
      }, 2000);

      setTimeout(() => {
        location.reload();
      }, 4000);
    }
  }
  const laberintoDiv = document.getElementById("laberinto");
  laberintoDiv.innerHTML = "";
  for (let y = 0; y < tamañoY; y++) {
    for (let x = 0; x < tamañoX; x++) {
      const celda = document.createElement("div");
      celda.classList.add("celda");
      if (matriz1[y][x] === "🟥") celda.classList.add("pared");
      else if (matriz1[y][x] === "⬛") celda.classList.add("pared1");
      else if (matriz1[y][x] === "🟦") celda.classList.add("pared2");
      else if (matriz1[y][x] === "⬜") celda.classList.add("camino");
      else if (matriz1[y][x] === "🟪") celda.classList.add("camino1");
      else if (matriz1[y][x] === "🟧") celda.classList.add("camino2");
      else if (matriz1[y][x] === "✖️") celda.classList.add("salida");
      else if (matriz1[y][x] === "❎") celda.classList.add("salida1");
      else if (matriz1[y][x] === "👌") celda.classList.add("salida2");
      else if (matriz1[y][x] === jugador) celda.classList.add("jugador");

      laberintoDiv.appendChild(celda);
    }
  }
  const celdaTamaño = 30;
  const zoomFactor = 1.256;
  const translateX =
    -(posX * celdaTamaño * zoomFactor) +
    1920 / 2 / zoomFactor -
    celdaTamaño / 2;
  const translateY =
    -(posY * celdaTamaño * zoomFactor) +
    1080 / 2 / zoomFactor -
    celdaTamaño / 2;
  laberintoDiv.style.transform = `scale(${zoomFactor}) translate(${translateX}px, ${translateY}px)`;
  console.clear();
  console.table(matriz1);
}


let vidas;

function asignarDificultad() {
  const dificultad = document.getElementById("dificultad").value;
  if (dificultad === "FACIL") {
    vidas = 6;
  } else if (dificultad === "NORMAL") {
    vidas = 3;
  } else if (dificultad === "DIFICIL") {
    vidas = 1;
  }

  document.getElementById(
    "resultado1"
  ).innerText = `Has elegido "${dificultad}" con un total de ${vidas} vidas.`;
  document.getElementById("vidas").textContent = `VIDAS ACTUALES ${vidas}`;
}

matriz1[posY][posX] = jugador;
const sonido = new Audio("roblox.mp3");
//MOVIMIENTO DEL JUGADOR
function moverPersonaje(movimiento) {
  let nuevaY = posY;
  let nuevaX = posX;

  if (movimiento === "arriba" && nuevaY > 0) {
    nuevaY--;
  } else if (movimiento === "abajo" && nuevaY < limitesMatrizY) {
    nuevaY++;
  } else if (movimiento === "derecha" && nuevaX < limitesMatrizX) {
    nuevaX++;
  } else if (movimiento === "izquierda" && nuevaX > 0) {
    nuevaX--;
  }

  if (
    matriz1[nuevaY][nuevaX] === camino[caminoSorteo] ||
    matriz1[nuevaY][nuevaX] === sD
  ) {
    matriz1[posY][posX] = camino[caminoSorteo];
    matriz1[nuevaY][nuevaX] = "👨";

    posY = nuevaY;
    posX = nuevaX;
  } else if (
    matriz1[nuevaY][nuevaX] === "🟥" ||
    matriz1[nuevaY][nuevaX] === "⬛" ||
    matriz1[nuevaY][nuevaX] === "🟦"
  ) {
    sonido.play();
    matriz1[posY][posX] = camino[caminoSorteo];
    matriz1[0][0] = "👨";
    posY = 0;
    posX = 0;
    vidas = vidas - 1;

    document.getElementById("vidas").textContent = `VIDAS ACTUALES ${vidas}`;

    if (vidas === 0) {
      function mostrarPerdiste() {
        const overlay12 = document.getElementById("overlay12");
        overlay12.style.display = "flex";
      }
      setTimeout(() => {
        mostrarPerdiste();
      }, 1500);
      setTimeout(() => {
        location.reload();
      }, 2000);
    } else {
      if (vidas === 1) {
        alert("Moriste TE QUEDA " + vidas + " VIDA");
      } else {
        alert("Moriste TE QUEDAN " + vidas + " VIDAS");
      }
    }
  }
}

document.addEventListener("keydown", function (event) {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }
  if (
    vidas === 1 ||
    vidas === 2 ||
    vidas === 3 ||
    vidas === 4 ||
    vidas === 5 ||
    vidas === 6
  ) {
    if (event.key === "w" || event.key === "W" || event.key === "ArrowUp") {
      moverPersonaje("arriba");
    } else if (
      event.key === "s" ||
      event.key === "S" ||
      event.key === "ArrowDown"
    ) {
      moverPersonaje("abajo");
    } else if (
      event.key === "a" ||
      event.key === "A" ||
      event.key === "ArrowLeft"
    ) {
      moverPersonaje("izquierda");
    } else if (
      event.key === "d" ||
      event.key === "D" ||
      event.key === "ArrowRight"
    ) {
      moverPersonaje("derecha");
    }
  } else if (vidas === 0) {
  } else {
    alert("Elige dificultad");
  }
  actualizarConsola();
});
