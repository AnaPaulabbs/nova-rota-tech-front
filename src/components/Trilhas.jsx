import { useState } from 'react';
import './Trilhas.css';

const trilhasIniciais = [
  {
    id: 1,
    nivel: 'Iniciante',
    titulo: 'Lógica e Fundamentos Web',
    descricao: 'Algoritmos, Git, HTML, CSS e JavaScript na prática para construir seus primeiros projetos.',
    duracao: '6 semanas',
    modulos: [
      'Módulo 1: Lógica de programação, fluxogramas e teste de mesa',
      'Módulo 2: Versionamento de código com Git e GitHub',
      'Módulo 3: Estruturação semântica com HTML5 e estilização com CSS3',
      'Módulo 4: Interatividade e manipulação do DOM com JavaScript',
    ],
  },
  {
    id: 2,
    nivel: 'Intermediário',
    titulo: 'Desenvolvimento Back-end com Java',
    descricao: 'Programação Orientada a Objetos, criação de APIs REST com Spring Boot e integração com MySQL.',
    duracao: '8 semanas',
    modulos: [
      'Módulo 1: Fundamentos da linguagem Java e Orientação a Objetos',
      'Módulo 2: Modelagem relacional e consultas SQL com MySQL',
      'Módulo 3: Construção de APIs RESTful com Spring Boot e Spring Data JPA',
      'Módulo 4: Validações, tratamento de exceções e documentação',
    ],
  },
  {
    id: 3,
    nivel: 'Intermediário',
    titulo: 'Front-end Moderno com React',
    descricao: 'Componentização, consumo de APIs, gerenciamento de estado e interfaces responsivas.',
    duracao: '6 semanas',
    modulos: [
      'Módulo 1: Criação de projeto com Vite, JSX e arquitetura de componentes',
      'Módulo 2: Props, renderização condicional e listas dinâmicas',
      'Módulo 3: Gerenciamento de estado e ciclo de vida com Hooks (useState e useEffect)',
      'Módulo 4: Integração com APIs REST utilizando Fetch/Axios',
    ],
  },
];

export function Trilhas() {
  const [trilhaSelecionada, setTrilhaSelecionada] = useState(null);

  return (
    <section className="trilhas" id="trilhas">
      <div className="trilhas-container">
        <div className="trilhas-cabecalho">
          <h2>Trilhas de Aprendizado</h2>
          <p>Escolha por onde começar sua jornada na tecnologia com foco no que o mercado pede.</p>
        </div>

        <div className="trilhas-grid">
          {trilhasIniciais.map((trilha) => (
            <article key={trilha.id} className="trilha-card">
              <div>
                <div className="trilha-topo">
                  <span className="trilha-nivel">{trilha.nivel}</span>
                  <span className="trilha-duracao">{trilha.duracao}</span>
                </div>
                <h3>{trilha.titulo}</h3>
                <p>{trilha.descricao}</p>
              </div>

              <button
                className="btn-trilha"
                onClick={() => setTrilhaSelecionada(trilha)}
              >
                Ver detalhes
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Modal com a ementa da trilha */}
      {trilhaSelecionada && (
        <div className="modal-overlay" onClick={() => setTrilhaSelecionada(null)}>
          <div className="modal-conteudo" onClick={(e) => e.stopPropagation()}>
            <div className="modal-cabecalho">
              <div>
                <span className="trilha-nivel">{trilhaSelecionada.nivel}</span>
                <span className="modal-duracao"> • {trilhaSelecionada.duracao}</span>
              </div>
              <button
                className="modal-fechar"
                onClick={() => setTrilhaSelecionada(null)}
                aria-label="Fechar modal"
              >
                ×
              </button>
            </div>

            <h3>{trilhaSelecionada.titulo}</h3>
            <p className="modal-descricao">{trilhaSelecionada.descricao}</p>

            <h4 className="modal-subtitulo">Ementa do curso</h4>
            <ul className="modal-lista">
              {trilhaSelecionada.modulos.map((modulo, index) => (
                <li key={index}>{modulo}</li>
              ))}
            </ul>

            <div className="modal-rodape">
              <button
                className="btn-fechar-secundario"
                onClick={() => setTrilhaSelecionada(null)}
              >
                Fechar
              </button>
              <button
                className="btn-inscrever"
                onClick={() => {
                  alert(`Inscrição iniciada na trilha: ${trilhaSelecionada.titulo}`);
                  setTrilhaSelecionada(null);
                }}
              >
                Quero fazer essa trilha
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}