import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());


const actualizarHistorial = (req, res, operacion) => {
  let historial = req.cookies.historial ? JSON.parse(req.cookies.historial) : [];
  historial.push(operacion);
  res.cookie('historial', JSON.stringify(historial));
};


const validarNumeros = (req, res, next) => {
  const { num1, num2 } = req.body;
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  if (isNaN(n1) || isNaN(n2)) {
    return res.status(400).json({ error: 'Ambos valores en el cuerpo deben ser números válidos.' });
  }

  req.n1 = n1;
  req.n2 = n2;
  next();
};


app.post('/sumar', validarNumeros, (req, res) => {
  const resultado = req.n1 + req.n2;
  const operacion = `${req.n1} + ${req.n2} = ${resultado}`;
  actualizarHistorial(req, res, operacion);
  res.json({ resultado });
});


app.post('/restar', validarNumeros, (req, res) => {
  const resultado = req.n1 - req.n2;
  const operacion = `${req.n1} - ${req.n2} = ${resultado}`;
  actualizarHistorial(req, res, operacion);
  res.json({ resultado });
});


app.post('/multiplicar', validarNumeros, (req, res) => {
  const resultado = req.n1 * req.n2;
  const operacion = `${req.n1} * ${req.n2} = ${resultado}`;
  actualizarHistorial(req, res, operacion);
  res.json({ resultado });
});


app.post('/dividir', validarNumeros, (req, res) => {
  if (req.n2 === 0) {
    return res.status(400).json({ error: 'No se puede dividir por cero.' });
  }
  const resultado = req.n1 / req.n2;
  const operacion = `${req.n1} / ${req.n2} = ${resultado}`;
  actualizarHistorial(req, res, operacion);
  res.json({ resultado });
});


app.get('/historial', (req, res) => {
  const historial = req.cookies.historial ? JSON.parse(req.cookies.historial) : [];
  res.json({ historial });
});

app.listen(PORT, () => {
  console.log(`Servidor de la calculadora escuchando en http://localhost:${PORT}`);
});