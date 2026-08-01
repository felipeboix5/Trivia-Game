//1.Funciones de Inicio, Seccion y carga de DatosPrueba//
window.addEventListener("load", inicio);
let puntos = 0;
let puntajeMaximo = 0;
let arraySol = [];
let respuestaCorrecta = "";
let llamada = false;

//Defino mi sistema//
let sistema = new System();

//Se cargan las funciones iniciales como la funcionalidad de botones y la consulta//
function inicio() {
  mostrarSeccion("dgs");
  datosPruebaConsulta();
  desaparecer();

  document.getElementById("nav1").addEventListener("click", sectionToShow1);
  document.getElementById("nav2").addEventListener("click", sectionToShow2);
  document.getElementById("nav3").addEventListener("click", sectionToShow3);

  document
    .getElementById("botonAgregar1")
    .addEventListener("click", botAgrTema);
  document
    .getElementById("botonAgregar2")
    .addEventListener("click", botAgrPregunta);
  document
    .getElementById("botJugar")
    .addEventListener("click", cargaPreguntasAJugar);
  document.getElementById("botAyuda").addEventListener("click", botAyuda);
  document
    .getElementById("botSiguientePregunta")
    .addEventListener("click", botSiguientePregunta);
  document.getElementById("botTerminar").addEventListener("click", botTerminar);

  document.querySelectorAll("input[name=Preg1]").forEach((radio) => {
    radio.addEventListener("change", () => {
      ordenarLista();
      cargaDePreguntasTabla();
    });
  });
}

//Se consulta si se quieren cargar los datos de datos Prueba
function datosPruebaConsulta() {
  let resp = prompt(
    "Desea cargar las preguntas pre-establecidas? Si o No?.",
  ).toUpperCase();
  if (resp === "SI") {
    sistema.cargaDeDatosPrueba(preguntas);
  }
}

//Las siguientes 4 funciones se relacionan al display de cada seccion//
function sectionToShow1() {
  if (llamada) {
    botTerminar();
  }

  mostrarSeccion("dgs");
}

function sectionToShow2() {
  if (llamada) {
    botTerminar();
  }
  mostrarSeccion("gtygps");
}

function sectionToShow3() {
  if (llamada) {
    botTerminar();
  }
  mostrarSeccion("ajs");
}

function mostrarSeccion(idSecShow) {
  document.getElementById("dgs").style.display = "none";
  document.getElementById("gtygps").style.display = "none";
  document.getElementById("ajs").style.display = "none";

  document.getElementById(idSecShow).style.display = "block";
}

//------------------------------------------------------------------//
//2.Funciones de Carga de Elementos//

//Aviso: getRandomColorBetweenYellowAndBrown() surgió de chatGPT, no encontré información de como hacerlo
function getRandomColorBetweenYellowAndBrown() {
  let yellow = { r: 255, g: 255, b: 0 };
  let brown = { r: 165, g: 42, b: 42 };

  // Define a step size to adjust the color towards brown gradually
  let step = 100;

  // Adjust the RGB values towards brown
  let r = yellow.r - Math.floor(Math.random() * step); // Decrease red towards brown
  let g = yellow.g - Math.floor(Math.random() * step); // Decrease green towards brown
  let b = yellow.b - Math.floor(Math.random() * step); // Decrease blue towards brown

  // Ensure values don't go below the brown range
  r = Math.max(r, brown.r);
  g = Math.max(g, brown.g);
  b = Math.max(b, brown.b);

  // Convert the adjusted RGB values to hexadecimal
  let toHex = (value) => value.toString(16).padStart(2, "0");
  let colorHex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  return colorHex;
}

//Cambio de parrafo con total de temas
function totalTemas() {
  cantidad = document.getElementById("lista1").children.length;
  document.getElementById("pTemas").textContent =
    "Lista de temas (total de temas: " + cantidad + ")";
}

//Carga de temas en lista//
function cargaDeTemasLista() {
  let listaTemas = sistema.listaTemas;
  let listaCarga = document.getElementById("lista1");
  listaCarga.innerHTML = "";

  listaTemas.forEach((tema) => {
    {
      let listaItem = document.createElement("li");
      listaItem.textContent = tema.nombre + ": " + tema.descripcion;
      listaCarga.appendChild(listaItem);
    }
  });
  totalTemas();
}

//Cambia el parrafo de promedio. Cuida el no dividir entre cero//
function cargaDePromedio() {
  let lPreg = sistema.listaPreguntas.length;
  let lTem = sistema.listaTemas.length;
  let cantidad = (lPreg / lTem).toFixed(2);

  let parrafo = document.getElementById("pTemas2");

  switch (lTem) {
    case 0:
      parrafo.textContent =
        "Promedio de preguntas por tema (cantidad total de preguntas/cantidad total de temas): No disponible";
      break;
    default:
      parrafo.textContent =
        "Promedio de preguntas por tema (cantidad total de preguntas/cantidad total de temas): " +
        cantidad;
      break;
  }
}

//Carga la lista de temas sin preguntas//
function cargaDeTemasSinPregunta() {
  let listaPreguntas = sistema.listaPreguntas;
  let listaTemas = sistema.listaTemas;
  let arrayTSP = [];

  for (let i = 0; i < listaTemas.length; i++) {
    let cond = false;
    for (let j = 0; j < listaPreguntas.length; j++) {
      if (listaPreguntas[j].tema.nombre === listaTemas[i].nombre) {
        cond = true;
        break;
      }
    }
    if (!cond) {
      arrayTSP.push(listaTemas[i].nombre);
    }
  }

  if (arrayTSP.length === 0) {
    let lista = document.getElementById("listaTemasSinPregunta");
    lista.innerHTML = "";

    let listaItem = document.createElement("li");
    listaItem.textContent = "Sin Temas";
    lista.appendChild(listaItem);
  } else {
    let lista = document.getElementById("listaTemasSinPregunta");
    lista.innerHTML = "";

    for (let k = 0; k < arrayTSP.length; k++) {
      let listaItem = document.createElement("li");
      listaItem.textContent = arrayTSP[k];
      lista.appendChild(listaItem);
    }
  }
}

function cargaDeTemasSelect() {
  let listaTemas = sistema.listaTemas;
  let selectElement = document.getElementById("tema");
  selectElement.innerHTML = "";
  let selectElement2 = document.getElementById("stae");
  selectElement2.innerHTML = "";

  for (let i = 0; i < listaTemas.length; i++) {
    let option = document.createElement("option");
    option.textContent = listaTemas[i].nombre;
    selectElement.appendChild(option);

    let option2 = document.createElement("option");
    option2.textContent = listaTemas[i].nombre;
    selectElement2.appendChild(option2);
  }
}

function cargaDePreguntasRegistradas() {
  let listaPreguntas = sistema.listaPreguntas;
  document.getElementById("totalPreguntasRegistradas").textContent =
    "Total de preguntas registradas: " + listaPreguntas.length + " preguntas";
}

//Carga de Preguntas para Tabla//
function cargaDePreguntasTabla() {
  ordenarLista();

  let listaPreguntas = sistema.listaPreguntas;
  let tabla = document.getElementById("tabla");
  tabla.innerHTML =
    "<th><b>Nombre del tema</b></th><th><b>Nivel</b></th><th><b>Texto de la pregunta</b></th><th><b>Respuesta correcta</b></th><th><b>Respuestas incorrectas</b></th>";

  listaPreguntas.forEach((pregunta) => {
    let fila = document.createElement("tr");
    fila.style.background = pregunta.tema.color;

    let celdaNombre = document.createElement("td");
    celdaNombre.textContent = pregunta.tema.nombre;
    fila.appendChild(celdaNombre);

    let celdaNivel = document.createElement("td");
    celdaNivel.textContent = pregunta.nivel;
    fila.appendChild(celdaNivel);

    let celdaTexto = document.createElement("td");
    celdaTexto.textContent = pregunta.texto;
    fila.appendChild(celdaTexto);

    let celdaRespuestaCorrecta = document.createElement("td");
    celdaRespuestaCorrecta.textContent = pregunta.respuestaCorrecta;
    fila.appendChild(celdaRespuestaCorrecta);

    let celdaRespuestasIncorrectas = document.createElement("td");
    celdaRespuestasIncorrectas.textContent =
      pregunta.respuestasIncorrectas.join(", ");
    fila.appendChild(celdaRespuestasIncorrectas);

    tabla.appendChild(fila);
  });
}

function resetearPregunta() {
  document.getElementById("tatip").textContent = "TEXTO DE LA PREGUNTA";
  let sj1 = document.getElementById("sj1");
  sj1.innerHTML = "";

  let respuestas = ["Respuesta 1", "Respuesta 2", "Respuesta 3"];
  respuestas.forEach((respuesta) => {
    let boton = document.createElement("button");
    boton.type = "button";
    boton.className = "bottT1";
    boton.textContent = respuesta;
    sj1.appendChild(boton);
  });

  document.getElementById("tatip").style.background = "";
}

//Funcion que ordena mi tabla//
function ordenarLista() {
  let listaPreguntas = sistema.listaPreguntas;
  let orden = document.querySelector("input[name=Preg1]:checked").value;

  if (orden === "1") {
    listaPreguntas.sort((a, b) => {
      let temaA = a.tema.nombre.toUpperCase();
      let temaB = b.tema.nombre.toUpperCase();
      if (temaA < temaB) return -1;
      if (temaA > temaB) return 1;

      return a.nivel - b.nivel;
    });
  } else {
    listaPreguntas.sort((a, b) => {
      let temaA = a.tema.nombre.toUpperCase();
      let temaB = b.tema.nombre.toUpperCase();
      if (temaA > temaB) return -1;
      if (temaA < temaB) return 1;

      return a.nivel - b.nivel;
    });
  }
}

function sumarPuntos(puntaje) {
  puntos += puntaje;
}

function cargaPuntajeAcumulado() {
  let cantidad = puntos;
  document.getElementById("pPuntajeAcumulado").textContent =
    "Puntaje acumulado en esta Partida: " + cantidad;
}

function cargaPuntajeMaximo() {
  let cantidad = puntajeMaximo;
  document.getElementById("pPuntajeMaximo").textContent =
    "Máximo puntaje obtenido por un jugador: " + cantidad;
}

function removerDeArray(pregunta) {
  let index = arraySol.findIndex((p) => p.texto === pregunta.texto);

  if (index !== -1) {
    arraySol.splice(index, 1);
  }
}

function deshabilitar() {
  b1 = document.getElementById("stae");
  b2 = document.getElementById("nvlj");
  b3 = document.getElementById("botJugar");

  b1.disabled = true;
  b2.disabled = true;
  b3.disabled = true;
}

function habilitar() {
  b1 = document.getElementById("stae");
  b2 = document.getElementById("nvlj");
  b3 = document.getElementById("botJugar");

  b1.disabled = false;
  b2.disabled = false;
  b3.disabled = false;
}

function desaparecer() {
  document.getElementById("judini").style.display = "none";
}

function aparecer() {
  document.getElementById("judini").style.display = "block";
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
//------------------------------------------------------------------//
//3.Funciones de Botones//
function botAgrTema() {
  let form = document.getElementById("form1");
  let listaTemas = sistema.listaTemas;
  if (!form.reportValidity()) {
    alert("Datos inválidos");
  } else {
    let nombre = document.getElementById("nombre").value;
    let descripcion = document.getElementById("descrip").value;
    let temaExistente = listaTemas.find((t) => t.nombre === nombre);

    if (temaExistente) {
      alert("Tema existente.");
      return; //Retornamos para que no se siga corriendo si el if se aplica
    }

    let color = getRandomColorBetweenYellowAndBrown();
    let tema = new Tema(nombre, descripcion, color);
    sistema.agregarTema(tema);

    // document.getElementById("parrafoDefensa").innerHTML = nombre;
    for (let i = 0; i < sistema.listaTemas.length; i++) {
      let listaTemas = sistema.listaTemas;
      if (nombre.length >= listaTemas[i].nombre.length) {
        document.getElementById("parrafoDefensa").innerHTML = nombre;
      }
    }

    form.reset(); //Reseteamos el form

    sistema.refresh();
  }
}

function botAgrPregunta() {
  let form = document.getElementById("form2");
  let listaTemas = sistema.listaTemas;
  if (!form.reportValidity()) {
    alert("Datos inválidos");
  } else {
    let select = document.getElementById("tema");
    let temaSelect = select.options[select.selectedIndex].text;
    let valorSelect = select.value;

    let valor = 0;
    for (let i = 0; i < listaTemas.length; i++) {
      if (listaTemas[i].nombre === temaSelect) {
        valor = i;
        break;
      }
    }

    let tema = listaTemas[valor];
    let nivel = document.getElementById("nivel").value;
    let texto = document.getElementById("preg").value;
    let respuestaCorrecta = document.getElementById("correcta").value;
    let respuestasIncorrectas = document.getElementById("incorrectas").value;
    let respuestasIncorrectasArray = respuestasIncorrectas.split(",");

    let pregunta = new Pregunta(
      texto,
      respuestaCorrecta,
      respuestasIncorrectasArray,
      nivel,
      tema,
    );

    sistema.agregarPregunta(pregunta);
    sistema.refresh();
    select.value = valorSelect;
    form.reset();
  }
}

function cargaPreguntasAJugar() {
  let listaPreguntas = sistema.listaPreguntas;
  let form = document.getElementById("form3");
  if (!form.reportValidity()) {
    alert("Datos inválidos");
  } else {
    deshabilitar();
    let select = document.getElementById("stae");
    let temaSelect = select.options[select.selectedIndex].text;
    let nivel = document.getElementById("nvlj").value;

    arraySol = [];

    listaPreguntas.forEach((pregunta) => {
      if (pregunta.tema.nombre == temaSelect && pregunta.nivel == nivel) {
        arraySol.push(pregunta);
      }
    });
    llamada = true;
    jugar();
  }
}

function jugar() {
  if (arraySol.length > 0) {
    aparecer();
    let contenidoPregunta = document.getElementById("tatip");
    let span = document.getElementById("sj1");

    if (arraySol.length > 0) {
      let nAleatorio = Math.floor(Math.random() * arraySol.length);
      let pregunta = arraySol[nAleatorio];

      contenidoPregunta.style.background = pregunta.tema.color;
      contenidoPregunta.textContent = pregunta.texto;
      respuestaCorrecta = pregunta.respuestaCorrecta;

      let respuestas = [respuestaCorrecta, ...pregunta.respuestasIncorrectas];

      respuestas = shuffleArray(respuestas);

      span.innerHTML = "";

      respuestas.forEach((respuesta) => {
        let boton = document.createElement("button");
        boton.type = "button";
        boton.className = "bottT1";
        boton.textContent = respuesta;
        boton.style.background = pregunta.tema.color;
        boton.addEventListener("click", () =>
          verificar(respuesta, respuestaCorrecta, pregunta, boton),
        );
        span.appendChild(boton);
      });
    }
  } else {
    alert("No hay más preguntas disponibles");
    habilitar();
    botTerminar();
  }
}

function verificar(respuesta, respuestaCorrecta, pregunta, boton) {
  let botones = document.querySelectorAll(".bottT1");
  if (respuesta === respuestaCorrecta) {
    document.getElementById("audCorrecto").play();
    boton.style.background = "green";
    sumarPuntos(10);
    removerDeArray(pregunta);
    cargaPuntajeAcumulado();
    botones.forEach((b) => {
      b.disabled = true;
    });
  } else {
    document.getElementById("audIncorrecto").play();
    boton.style.background = "red";
    sumarPuntos(-1);
    removerDeArray(pregunta);
    cargaPuntajeAcumulado();
    boton.disabled = true;
  }
}

function botAyuda() {
  if (respuestaCorrecta) {
    alert(
      "La primera letra de la respuesta correcta es: " +
        respuestaCorrecta.charAt(0),
    );
  } else {
    alert("No hay una pregunta activa");
  }
}

function botSiguientePregunta() {
  jugar();
}

function botTerminar() {
  alert("Tu puntaje final es:" + puntos);
  if (puntos > puntajeMaximo) {
    puntajeMaximo = puntos;
  }
  puntos = 0;
  habilitar();
  cargaPuntajeAcumulado();
  cargaPuntajeMaximo();
  resetearPregunta();
  desaparecer();
  respuestaCorrecta = "";

  llamada = false;
}
