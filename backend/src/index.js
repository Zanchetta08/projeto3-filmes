// backend/src/index.js
const express = require("express");
const cors = require("cors");
const db = require("./db");
const {
  mapOmdbToInternal,
  validarListaFilmes,
  buildInsertParams
} = require("./filmesService");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// rota de healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// POST /api/save
app.post("/api/save", async (req, res) => {
  const filmes = req.body;

  if (!validarListaFilmes(filmes)) {
    return res
      .status(400)
      .json({ error: "Corpo da requisição deve ser um array não vazio" });
  }

  try {
    const insertQuery = `
      INSERT INTO filmes (imdb_id, titulo, ano, poster, nota)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (imdb_id) DO UPDATE
      SET titulo = EXCLUDED.titulo,
          ano = EXCLUDED.ano,
          poster = EXCLUDED.poster,
          nota = EXCLUDED.nota;
    `;

    for (const f of filmes) {
      const internal = mapOmdbToInternal(f);
      const params = buildInsertParams(internal);
      await db.query(insertQuery, params);
    }

    res.json({ message: "Filmes salvos/atualizados com sucesso" });
  } catch (err) {
    console.error("Erro ao salvar filmes no banco:", err);
    res.status(500).json({ error: "Erro ao salvar filmes no banco" });
  }
});

// GET /api/filmes
app.get("/api/filmes", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, imdb_id, titulo, ano, poster, nota FROM filmes ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Erro ao listar filmes:", err);
    res.status(500).json({ error: "Erro ao listar filmes" });
  }
});

// Só sobe o servidor de verdade se NÃO estiver em testes
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Backend ouvindo na porta ${PORT}`);
  });
}

// exporta o app para o supertest
module.exports = app;
