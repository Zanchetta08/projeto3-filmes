// backend/tests/unit/filmesService.test.js
const {
  mapOmdbToInternal,
  validarListaFilmes,
  buildInsertParams
} = require("../../src/filmesService");

describe("mapOmdbToInternal", () => {
  test("mapeia campos básicos corretamente", () => {
    const movie = {
      imdbID: "tt0133093",
      Title: "The Matrix",
      Year: "1999",
      Poster: "http://img.com/matrix.jpg",
      imdbRating: "8.7"
    };

    const internal = mapOmdbToInternal(movie);

    expect(internal).toEqual({
      imdb_id: "tt0133093",
      titulo: "The Matrix",
      ano: "1999",
      poster: "http://img.com/matrix.jpg",
      nota: "8.7"
    });
  });

  test("preenche strings vazias quando campos não existem", () => {
    const movie = {};
    const internal = mapOmdbToInternal(movie);

    expect(internal.imdb_id).toBeNull();
    expect(internal.titulo).toBe("");
    expect(internal.ano).toBe("");
    expect(internal.poster).toBe("");
    expect(internal.nota).toBeNull();
  });
});

describe("validarListaFilmes", () => {
  test("retorna false quando não é array", () => {
    expect(validarListaFilmes(null)).toBe(false);
    expect(validarListaFilmes({})).toBe(false);
    expect(validarListaFilmes("string")).toBe(false);
  });

  test("retorna false para array vazio", () => {
    expect(validarListaFilmes([])).toBe(false);
  });

  test("retorna true para array com pelo menos 1 filme", () => {
    const filmes = [{ Title: "Test" }];
    expect(validarListaFilmes(filmes)).toBe(true);
  });
});

describe("buildInsertParams", () => {
  test("monta o array de parâmetros na ordem correta", () => {
    const internal = {
      imdb_id: "tt0133093",
      titulo: "The Matrix",
      ano: "1999",
      poster: "http://img.com/matrix.jpg",
      nota: "8.7"
    };

    const params = buildInsertParams(internal);

    expect(params).toEqual([
      "tt0133093",
      "The Matrix",
      "1999",
      "http://img.com/matrix.jpg",
      "8.7"
    ]);
  });

  test("aceita nota nula sem quebrar", () => {
    const internal = {
      imdb_id: "tt0000000",
      titulo: "Sem Nota",
      ano: "2024",
      poster: "",
      nota: null
    };

    const params = buildInsertParams(internal);

    expect(params[4]).toBeNull();
  });
});
