
const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const port = 3000;


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Futebol3@", 
  database: "sistema_agendamento",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Conectado ao MySQL!");
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";
  db.query(sql, [email, senha], (err, result) => {
    if (err) throw err;
    if (result.length > 0) {
      const usuario = result[0];
      res.redirect(`/plano.html?nome=${encodeURIComponent(usuario.nome)}&id=${usuario.id}`);
    } else {
      res.send("<h2>Usuário ou senha incorretos. <a href='/index.html'>Voltar</a></h2>");
    }
  });
});


app.post("/cadastro", (req, res) => {
  const { nome, email, senha } = req.body;
  const sql = "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";
  db.query(sql, [nome, email, senha], (err) => {
    if (err) throw err;
    res.redirect("/index.html");
  });
});


app.post("/agendar", (req, res) => {
  const { usuario_id, medico_id, procedimento_id } = req.body;

  const sql = `
    INSERT INTO agendamentos (usuario_id, medico_id, procedimento_id, data_agendamento)
    VALUES (?, ?, ?, NOW())
  `;
  db.query(sql, [usuario_id, medico_id, procedimento_id], (err) => {
    if (err) throw err;
    res.redirect("/sucesso.html");
  });
});

app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
