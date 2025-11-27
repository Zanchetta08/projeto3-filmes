import { useState } from "react";

// Base da API do backend.
// - No Docker: vem de REACT_APP_API_URL (definida no docker-compose)
// - Fora do Docker: cai no IP antigo como fallback
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";

function App() {
  const [query, setQuery] = useState("");
  const [filmes, setFilmes] = useState([]);
  const [salvos, setSalvos] = useState([]);

  const buscarFilmes = async () => {
    try {
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=27078fa9&s=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();

      if (data.Response === "False") {
        alert("Nenhum filme encontrado");
        setFilmes([]);
        return;
      }

      const lista = data.Search || [];
      setFilmes(lista);

      if (lista.length > 0) {
        console.log("Lista:", lista);
        const resp = await fetch(`${API_BASE_URL}/api/save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lista),
        });

        if (!resp.ok) {
          console.error("Erro ao salvar filmes no backend");
        } else {
          console.log("Filmes enviados para o backend");
        }
      }
    } catch (err) {
      console.error("Erro ao buscar na API externa ou enviar ao backend:", err);
      alert("Ocorreu um erro ao buscar os filmes.");
    }
  };

  const carregarFilmesSalvos = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/filmes`);
      if (!res.ok) throw new Error("Erro ao carregar filmes salvos");
      const data = await res.json();
      setSalvos(data);
    } catch (err) {
      console.error("Erro ao buscar filmes salvos no backend:", err);
      alert("Não foi possível carregar os filmes salvos.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Catálogo de Filmes</h1>

      <div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite um filme"
        />
        <button onClick={buscarFilmes}>Buscar na API</button>
        <button onClick={carregarFilmesSalvos}>Ver salvos no banco</button>
      </div>

      <h2>📡 Resultados da API</h2>
      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {filmes.map((f, i) => (
          <div key={i} style={{ margin: "10px" }}>
            <img src={f.Poster} alt={f.Title} width="100" />
            <p>
              {f.Title} ({f.Year})
            </p>
          </div>
        ))}
      </div>

      <h2>💾 Filmes no Banco de Dados</h2>
      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {salvos.map((f, i) => (
          <div key={i} style={{ margin: "10px" }}>
            <img src={f.poster} alt={f.titulo} width="100" />
            <p>
              {f.titulo} ({f.ano})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
