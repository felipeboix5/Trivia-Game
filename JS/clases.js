class System {
  constructor() {
    this.listaPreguntas = [];
    this.listaTemas = [];
  }

  cargaDeDatosPrueba(preguntas) {
    preguntas.forEach((elemento) => {
      let nombreTema = elemento.tema.nombre;
      let tema = this.listaTemas.find((t) => t.nombre === nombreTema); //Se verifica si existe el tema dentro de listaTemas;

      if (!tema) {
        let color = getRandomColorBetweenYellowAndBrown();
        tema = new Tema(elemento.tema.nombre, elemento.tema.descripcion, color);
        this.agregarTema(tema);
      }

      let pregunta = new Pregunta(
        elemento.texto,
        elemento.respuestaCorrecta,
        elemento.respuestasIncorrectas,
        elemento.nivel,
        tema,
      );

      this.agregarPregunta(pregunta);
    });
    this.refresh();
  }

  //Agregar Temas//
  agregarTema(tema) {
    let existingTema = this.listaTemas.some(
      (t) => t.nombre.toLowerCase() === tema.nombre.toLowerCase(),
    );

    if (!existingTema) {
      this.listaTemas.push(tema);
      this.refresh();
    } else {
      alert("Tema ya existente.");
    }
  }

  agregarPregunta(pregunta) {
    let error = 0;
    let existe = this.listaPreguntas.some(
      (p) =>
        p.texto.toUpperCase() === pregunta.texto.toUpperCase() &&
        p.tema.nombre.toUpperCase() === pregunta.tema.nombre.toUpperCase(),
    );
    if (existe) {
      alert("Pregunta ya existe dentro del tema");
      error = 1;
    }

    if (pregunta.respuestasIncorrectas.includes(pregunta.respuestaCorrecta)) {
      alert(
        "La respuesta correcta no puede estar incluida en las respuestas incorrectas",
      );
      error = 1;
    }

    if (error === 0) {
      this.listaPreguntas.push(pregunta);
      this.refresh();
    }
  }

  refresh() {
    cargaDeTemasLista();
    cargaDePromedio();
    cargaDeTemasSinPregunta();
    cargaDeTemasSelect();
    cargaDePreguntasRegistradas();
    cargaDePreguntasTabla();
  }
}

class Pregunta {
  constructor(texto, respuestaCorrecta, respuestasIncorrectas, nivel, tema) {
    this.texto = texto;
    this.respuestaCorrecta = respuestaCorrecta;
    this.respuestasIncorrectas = respuestasIncorrectas;
    this.nivel = nivel;
    this.tema = tema;
  }
}

class Tema {
  constructor(nombre, descripcion, color, parecidos) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.color = color;
    this.parecidos = parecidos;
  }
}
