// backend/src/db.js
const { Pool } = require("pg");

// Jest já seta NODE_ENV = "test" por padrão
const isTest = process.env.NODE_ENV === "test";

const pool = new Pool({
  // Nos testes (Jest), usa localhost
  // Nos containers Docker, usa o serviço "db"
  host: process.env.DB_HOST || (isTest ? "localhost" : "db"),
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "movies",
  password: process.env.DB_PASS || "movies",
  database: process.env.DB_NAME || "movies"
});

module.exports = {
  query: (text, params) => pool.query(text, params)
};
