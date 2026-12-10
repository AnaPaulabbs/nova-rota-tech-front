import { Link } from 'react-router-dom';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Header Público */}
      <header className="landing-header">
        <div className="header-content">
          <Link to="/" className="brand-logo">
            <strong>Nova Rota</strong> <span>Tech</span>
          </Link>

          <nav className="nav-links">
            <a href="#trilhas">Trilhas</a>
            <a href="#mentorias">Mentorias</a>
            <a href="#comunidade">Comunidade</a>
          </nav>

          <div className="header-actions">
            <Link to="/dashboard" className="btn-outline">
              Entrar
            </Link>
            <Link to="/dashboard" className="btn-primary">
              Começar agora
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <span className="pill-badge">Carreira &amp; Inclusão na Tecnologia</span>
        <h1>Sua transição de carreira para a tecnologia começa aqui.</h1>
        <p className="hero-subtitle">
          Trilhas práticas de aprendizado, mentoria com mulheres da área e uma
          comunidade de apoio para você conquistar sua primeira vaga em tech com
          segurança.
        </p>
        <div className="hero-buttons">
          <a href="#trilhas" className="btn-primary">
            Explorar trilhas
          </a>
          <a href="#comunidade" className="btn-outline">
            Conhecer a comunidade
          </a>
        </div>
      </section>

      {/* Trilhas de Aprendizado */}
      <section id="trilhas" className="section-container">
        <div className="section-header">
          <h2>Trilhas de Aprendizado</h2>
          <p>
            Escolha por onde começar sua jornada na tecnologia com foco no que o
            mercado pede.
          </p>
        </div>

        <div className="cards-grid-3">
          {/* Card 1 */}
          <article className="trilha-card">
            <div className="card-meta">
              <span className="tag-level">Iniciante</span>
              <span className="tag-duration">6 semanas</span>
            </div>
            <h3>Lógica e Fundamentos Web</h3>
            <p>
              Algoritmos, Git, HTML, CSS e JavaScript na prática para construir
              seus primeiros projetos.
            </p>
            <Link to="/dashboard" className="card-link">
              Ver detalhes →
            </Link>
          </article>

          {/* Card 2 */}
          <article className="trilha-card">
            <div className="card-meta">
              <span className="tag-level">Intermediário</span>
              <span className="tag-duration">8 semanas</span>
            </div>
            <h3>Desenvolvimento Back-end com Java</h3>
            <p>
              Programação Orientada a Objetos, criação de APIs REST com Spring
              Boot e integração com MySQL.
            </p>
            <Link to="/dashboard" className="card-link">
              Ver detalhes →
            </Link>
          </article>

          {/* Card 3 */}
          <article className="trilha-card">
            <div className="card-meta">
              <span className="tag-level">Intermediário</span>
              <span className="tag-duration">6 semanas</span>
            </div>
            <h3>Front-end Moderno com React</h3>
            <p>
              Componentização, consumo de APIs, gerenciamento de estado e
              interfaces responsivas.
            </p>
            <Link to="/dashboard" className="card-link">
              Ver detalhes →
            </Link>
          </article>
        </div>
      </section>

      {/* Mentorias e Comunidade */}
      <section className="section-container">
        <div className="cards-grid-2">
          <div id="mentorias" className="feature-card">
            <span className="eyebrow">ACOMPANHAMENTO REAL</span>
            <h2>Mentorias com mulheres que já estão no mercado</h2>
            <p>
              Tire dúvidas sobre código, revise seu currículo e prepare-se para
              entrevistas técnicas com profissionais dispostas a acelerar a sua
              transição de carreira.
            </p>
          </div>

          <div id="comunidade" className="feature-card">
            <span className="eyebrow">REDE DE APOIO</span>
            <h2>Comunidade ativa e colaborativa</h2>
            <p>
              Compartilhe seus avanços, participe de grupos de estudo e construa
              projetos em equipe para fortalecer seu portfólio no GitHub.
            </p>
          </div>
        </div>
      </section>

      {/* Rodapé no mesmo padrão do Dashboard */}
      <footer className="landing-footer">
        <p>
          <strong>Nova Rota Tech</strong> — Impulsionando a transição de
          carreira feminina para a tecnologia.
        </p>
        <small>© 2026 Nova Rota Tech. Todos os direitos reservados.</small>
      </footer>
    </div>
  );
}