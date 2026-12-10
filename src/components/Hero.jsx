import './Hero.css';

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-container">
        <span className="hero-badge">Carreira & Inclusão na Tecnologia</span>
        
        <h1>
          Sua transição de carreira para a <span>tecnologia</span> começa aqui.
        </h1>
        
        <p>
          Trilhas práticas de aprendizado, mentoria com mulheres da área e uma 
          comunidade de apoio para você conquistar sua primeira vaga em tech com segurança.
        </p>

        <div className="hero-botoes">
          <a href="#trilhas" className="btn-principal">Explorar trilhas</a>
          <a href="#comunidade" className="btn-secundario">Conhecer a comunidade</a>
        </div>
      </div>
    </section>
  );
}