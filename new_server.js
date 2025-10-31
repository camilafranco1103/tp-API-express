const express = require("express");
const app = express();
const PORT = 3000;

// Middleware global: contar cantidad de peticiones
// TODO: Crear un middleware "contarPeticiones" que escuche todas las peticiuones y vaya sumando 1 al contador
let contador = 0;

function contarPeticiones(req, res, next) {
  contador += 1;
  console.log(`Request nro: ${contador}`);
  next();
}

app.use(contarPeticiones);

// Middleware local (a completar por el alumno)
// TODO: Crear un middleware "validarEdad" que lea req.query.edad
// y verifique que sea un número mayor o igual a 18.
// Si no cumple, responder con status 400 y mensaje "Acceso denegado".

function validarEdad(req, res, next) {
  const edad = req.query.edad ?? 0;
  if (edad < 18) {
    return res.status(400).send({ message: "Acceso denegado" });
  } else {
    res.send(`Acceso permitido`);
  }
  next();
}

// TODO: Ruta principal '/'
app.get("/", (req, res) => {
  res.send("Bienvenido a la API del TP N°2");
});

// TODO: Crear una ruta '/edad' que use el middleware "validarEdad"
// y devuelva "Acceso permitido" si la edad es válida.

function getEdad(req, res) {
  let edad = Number(req.query.edad) ?? "falta queryparam";
  res.send({ edad });
}

app.get("/edad", validarEdad, getEdad);

// TODO: Crear una ruta '/producto/:id' que reciba un id numérico.
// Si el id no es un número, devolver error 400.
// Si es válido, devolver un mensaje con el id.

function getValidationId(req, res) {
  let id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send("Ingrese un caracter numérico");
  } else {
    res.send(`El id es= ${id}`);
  }
}

app.get("/producto/:id", getValidationId);

// TODO: Crear una ruta '/promedio' que reciba tres notas por query (n1, n2, n3)
// y devuelva el promedio.
// Si falta alguna nota o no son números, devolver error 400.

function validateNumbers(req, res, next) {
  const { n1, n2, n3 } = req.query;

  if (
    n1 == null ||
    n2 == null ||
    n3 == null ||
    n1 === "" ||
    n2 === "" ||
    n3 === ""
  ) {
    return res.status(400).send("Faltan parámetros: n1, n2 y n3");
  }

  const a = Number(n1);
  const b = Number(n2);
  const c = Number(n3);

  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) {
    return res.status(400).send("Ingresa un caracter numérico");
  }
  req.numeros = { a, b, c };
  next();
}

function calcularPromedio(req, res) {
  const { a, b, c } = req.numeros;
  let promedio = (a + b + c) / 3;

  res.send(`El promedio de los 3 números es: ${promedio}`);
}
app.get("/promedio", validateNumbers, calcularPromedio);

// TODO: Crear una ruta '/hora' que devuelva la hora actual del servidor.

function getHora(req, res) {
  const ahora = new Date();
  const hora = ahora.toString().split(" ")[4];

  res.send({ hora });
}

app.get("/hora", getHora);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
