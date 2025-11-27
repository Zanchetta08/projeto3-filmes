// backend/src/filmesService.js

/**
 * Converte um item vindo da OMDB (Search) para o modelo interno.
 */
function mapOmdbToInternal(movie) {
  return {
    imdb_id: movie.imdbID || null,
    titulo: movie.Title || "",
    ano: movie.Year || "",
    poster: movie.Poster || "",
    nota: movie.imdbRating || null // pode vir undefined na Search
  };
}

/**
 * Valida a lista vinda do frontend antes de salvar.
 * Deve ser um array, com pelo menos 1 elemento.
 */
function validarListaFilmes(filmes) {
  if (!Array.isArray(filmes)) return false;
  if (filmes.length === 0) return false;
  return true;
}

/**
 * Monta os parâmetros para o INSERT no banco a partir de um filme interno.
 */
function buildInsertParams(internalMovie) {
  return [
    internalMovie.imdb_id,
    internalMovie.titulo,
    internalMovie.ano,
    internalMovie.poster,
    internalMovie.nota
  ];
}

module.exports = {
  mapOmdbToInternal,
  validarListaFilmes,
  buildInsertParams
};
