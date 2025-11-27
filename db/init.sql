-- db/init.sql
CREATE TABLE IF NOT EXISTS filmes (
    id SERIAL PRIMARY KEY,
    imdb_id VARCHAR(20) UNIQUE,
    titulo VARCHAR(255) NOT NULL,
    ano VARCHAR(10),
    poster TEXT,
    nota VARCHAR(10)
);
