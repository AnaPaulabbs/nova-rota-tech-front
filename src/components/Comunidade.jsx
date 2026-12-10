import './Comunidade.css';

export function Comunidade() {
  return (
    <section className="comunidade" id="mentorias">
      <div className="comunidade-container">
        <div className="comunidade-bloco">
          <span className="comunidade-tag">Acompanhamento Real</span>
          <h2>Mentorias com mulheres que já estão no mercado</h2>
          <p>
            Tire dúvidas sobre código, revise seu currículo e prepare-se para entrevistas
            técnicas com profissionais dispostas a acelerar a sua transição de carreira.
          </p>
        </div>

        <div className="comunidade-bloco" id="comunidade">
          <span className="comunidade-tag">Rede de Apoio</span>
          <h2>Comunidade ativa e colaborativa</h2>
          <p>
            Compartilhe seus avanços, participe de grupos de estudo e construa projetos
            em equipe para fortalecer seu portfólio no GitHub.
          </p>
        </div>
      </div>
    </section>
  );
}