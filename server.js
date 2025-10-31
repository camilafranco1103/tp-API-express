// request -> envio del user
// response <- respuesta al user

const express = require("express"); //importo express

const app = express();

const port = 3000;

app.use((req, res, next) => {
  console.log(
    `${new Date().toISOString()} - ${req.method} ${req.url} IP: ${req.ip}`
  );
  next();
});

/// → mensaje de bienvenida.

app.get("/", (req, res) => {
  res.send("Bienvenido a mi app");
});

///saludo/:nombre → devuelve “Hola, [nombre]”.

app.get("/saludo/:nombre", (req, res) => {
  const nombre = req.params.nombre ?? "";
  res.send(`Hola, ${nombre} `);
});

///suma?num1=10&num2=5 → devuelve la suma.

app.get("/suma", (req, res) => {
  const num1 = req.query.num1;
  const num2 = req.query.num2;
  if (!num1 || !num2) {
    res.status(400).send("Ingresa los query params num1 y num2");
  } else {
    suma = Number(num1) + Number(num2);
    res.send(`el total de la suma es = ${suma}`);
  }
});

///fecha → devuelve la fecha actual.

app.get("/fecha", (req, res) => {
  const now = new Date();
  const fecha = now.toLocaleDateString();
  res.send(`La fecha es ${fecha}`);
});

app.listen(port, () => {
  console.log("Servidor arrancado");
});
