import Link from "next/link";

export default function Home() {
  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <div className="hero-badges">
            <span className="badge">Next.js</span>
            <span className="badge">FastAPI</span>
            <span className="badge">SWAPI</span>
          </div>
          <h1 className="hero-title">Star Wars API – Front de Testes</h1>
          <p className="hero-subtitle">
            Dispare requisições, ajuste parâmetros e visualize respostas em
            tempo real. Que a força do fetch esteja com você.
          </p>
          <div className="hero-actions">
            <Link className="hero-secondary" href="/tester">
              Abrir tester
            </Link>
            {/* <a
              className="hero-cta"
              href="https://github.com/LuisFernandoBelato/Python-FastApi-SWAPI"
              target="_blank"
              rel="noreferrer"
            >
              Ver repositório
            </a> */}
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-card">
            <strong>6</strong>
            <span>Rotas principais</span>
          </div>
          <div className="hero-card">
            <strong>Includes</strong>
            <span>planets • species • vehicles • starships</span>
          </div>
          <div className="hero-card">
            <strong>Filtros: </strong>
            <span>id • all • order • search</span>
          </div>
        </div>
      </section>

      <div className="home-grid">
        <div className="home-card">
          <h3>Como usar: </h3>
          <p>
            Escolha a rota, abra o modal de parâmetros, marque includes e rode o
            teste.
          </p>
        </div>
        <div className="home-card">
          <h3>Query params: </h3>
          <p>
            Suporta id, all, order, search e include (planets, species,
            vehicles, starships).
          </p>
        </div>
        <div className="home-card">
          <h3>Dica: </h3>
          <p>
            Use `all=true` para trazer relações, ou refine marcando apenas o que
            precisa.
          </p>
        </div>
      </div>
    </main>
  );
}
