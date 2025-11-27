// backend/tests/integration/filmesRoutes.test.js
const request = require("supertest");
const app = require("../../src/index");
const db = require("../../src/db");

beforeAll(async () => {
  // garante que a tabela existe
  await db.query(`
    CREATE TABLE IF NOT EXISTS filmes (
      id SERIAL PRIMARY KEY,
      imdb_id VARCHAR(20) UNIQUE,
      titulo VARCHAR(255) NOT NULL,
      ano VARCHAR(10),
      poster TEXT,
      nota VARCHAR(10)
    );
  `);
});

beforeEach(async () => {
  // limpa a tabela antes de cada teste
  await db.query("DELETE FROM filmes;");
});

afterAll(async () => {
  // fecha conexões com o banco
  await db.query("DELETE FROM filmes;");
});

describe("Integração /api/save e /api/filmes", () => {
  test("POST /api/save salva filmes no banco", async () => {
    const filmesMock = [
      {
        imdbID: "tt0133093",
        Title: "The Matrix",
        Year: "1999",
        Poster: "http://img.com/matrix.jpg"
      },
      {
        imdbID: "tt0234215",
        Title: "The Matrix Reloaded",
        Year: "2003",
        Poster: "http://img.com/reloaded.jpg"
      }
    ];

    const res = await request(app)
      .post("/api/save")
      .send(filmesMock)
      .set("Content-Type", "application/json");

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty(
      "message",
      "Filmes salvos/atualizados com sucesso"
    );

    const { rows } = await db.query("SELECT * FROM filmes;");
    expect(rows.length).toBe(2);
  });

  test("GET /api/filmes retorna lista de filmes do banco", async () => {
    // insere direto no banco
    await db.query(
      `INSERT INTO filmes (imdb_id, titulo, ano, poster, nota)
       VALUES ($1, $2, $3, $4, $5);`,
      ["tt0000001", "Filme Teste", "2024", "http://img.com/poster.jpg", "7.5"]
    );

    const res = await request(app).get("/api/filmes");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
    expect(res.body[0]).toMatchObject({
      imdb_id: "tt0000001",
      titulo: "Filme Teste",
      ano: "2024"
    });
  });

  test("POST /api/save com corpo inválido retorna 400", async () => {
    const res = await request(app)
      .post("/api/save")
      .send({ foo: "bar" }) // não é array
      .set("Content-Type", "application/json");

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty(
      "error",
      "Corpo da requisição deve ser um array não vazio"
    );
  });
});
