const express = require("express");
const os = require("os");
const mysql = require("mysql2/promise");

const app = express();
const port = 3000;

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({
    disciplina: "Sistemas Operacionais",
    aluno: process.env.Isabelle_Cunha ||
    hostname: os.hostname(),
    plataforma: os.platform(),
    arquitetura: os.arch()
  });
});

app.get("/info", (req, res) => {
  res.json({
    pid: process.pid,
    uptime: Number(process.uptime().toFixed(2)),
    cpus: os.cpus().length
  });
});

app.get("/db-test", async (req, res) => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    const [rows] = await connection.execute("SELECT NOW() AS horario_banco");
    await connection.end();

    res.json({
      status: "Conexão com MySQL funcionando",
      banco: process.env.DB_NAME,
      resultado: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      status: "Erro ao conectar no MySQL",
      erro: error.message
    });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Aplicação rodando na porta ${port}`);
});
