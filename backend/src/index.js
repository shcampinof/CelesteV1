require('dotenv').config();
const express = require('express');
const cors = require('cors');

// 🔹 Importamos rutas de registros (mock temporal)
const registrosRoutes = require('./routes/registros');

// 🔹 Importamos módulo Oracle, pero NO lo usamos hasta tener credenciales
// const { initOracle, closeOracle } = require('./db');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// 🔹 Endpoint de estado
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    message: 'Backend CELESTE operativo (modo MOCK, sin Oracle)'
  });
});

// 🔹 Rutas principales (PPL + entrevista)
app.use('/api/registros', registrosRoutes);

// --------------------------------------------
//  ARRANQUE DEL SERVIDOR (modo mock)
// --------------------------------------------
function start() {
  console.log('Iniciando backend CELESTE en modo MOCK (sin Oracle)...');

  app.listen(port, () => {
    console.log(`Servidor CELESTE escuchando en http://localhost:${port}`);
  });
}

start();

// --------------------------------------------
//  CUANDO LLEGUE ORACLE, CAMBIAREMOS A ESTO:
// --------------------------------------------
/*
async function start() {
  try {
    await initOracle();
    app.listen(port, () => {
      console.log(`Servidor CELESTE escuchando en http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Error iniciando servidor:', err);
    process.exit(1);
  }
}

process.on('SIGINT', async () => {
  await closeOracle();
  process.exit(0);
});

start();
*/
