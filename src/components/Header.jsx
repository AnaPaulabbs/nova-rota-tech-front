import { useState } from 'react';
import './Header.css';

export function Header() {
  // null = fechado | 'login' = entrar | 'cadastro' = criar conta
  const [modoModal, setModoModal] = useState(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [areaInteresse, setAreaInteresse] = useState('Back-end Java');

  function abrirModal(modo) {
    setModoModal(modo);
  }

  function fecharModal() {
    setModoModal(null);
    setNome('');
    setEmail('');
    setSenha('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (modoModal === 'cadastro') {
      alert(`Cadastro realizado com sucesso!\nBem-vinda, ${nome} (${areaInteresse}).`);
    } else {
      alert(`Login realizado com sucesso para: ${email}`);
    }

    fecharModal();
  }

  return (
    <>
      <header className="header">
        <div className="header-container">
          <a href="#inicio" className="logo">
            Nova Rota <span>Tech</span>
          </a>

          <nav className="nav">
            <a href="#trilhas">Trilhas</a>
            <a href="#mentorias">Mentorias</a>
            <a href="#comunidade">Comunidade</a>
          </nav>

          <div className="header-acoes">
            <button
              type="button"
              className="btn-entrar"
              onClick={() => abrirModal('login')}
            >
              Entrar
            </button>
            <button
              type="button"
              className="btn-cadastrar"
              onClick={() => abrirModal('cadastro')}
            >
              Começar agora
            </button>
          </div>
        </div>
      </header>

      {/* Modal de Login e Cadastro */}
      {modoModal && (
        <div className="auth-overlay" onClick={fecharModal}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auth-topo">
              <h2>
                {modoModal === 'login' ? 'Bem-vinda de volta' : 'Crie sua conta gratuita'}
              </h2>
              <button
                type="button"
                className="auth-fechar"
                onClick={fecharModal}
                aria-label="Fechar modal"
              >
                ×
              </button>
            </div>

            <p className="auth-subtitulo">
              {modoModal === 'login'
                ? 'Acesse sua conta para acompanhar suas trilhas e mentorias.'
                : 'Dê o primeiro passo na sua transição de carreira para a tecnologia.'}
            </p>

            <form className="auth-form" onSubmit={handleSubmit}>
              {modoModal === 'cadastro' && (
                <div className="campo-grupo">
                  <label htmlFor="nome">Nome completo</label>
                  <input
                    id="nome"
                    type="text"
                    placeholder="Ex: Ana Paula Silva"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="campo-grupo">
                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="senha">Senha</label>
                <input
                  id="senha"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  minLength={6}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
              </div>

              {modoModal === 'cadastro' && (
                <div className="campo-grupo">
                  <label htmlFor="area">Trilha de maior interesse</label>
                  <select
                    id="area"
                    value={areaInteresse}
                    onChange={(e) => setAreaInteresse(e.target.value)}
                  >
                    <option value="Lógica e Fundamentos Web">Lógica e Fundamentos Web</option>
                    <option value="Back-end Java">Desenvolvimento Back-end com Java</option>
                    <option value="Front-end React">Front-end Moderno com React</option>
                  </select>
                </div>
              )}

              <button type="submit" className="btn-auth-enviar">
                {modoModal === 'login' ? 'Entrar na plataforma' : 'Criar minha conta'}
              </button>
            </form>

            <div className="auth-alternar">
              {modoModal === 'login' ? (
                <p>
                  Ainda não tem conta?{' '}
                  <button type="button" onClick={() => setModoModal('cadastro')}>
                    Cadastre-se agora
                  </button>
                </p>
              ) : (
                <p>
                  Já possui cadastro?{' '}
                  <button type="button" onClick={() => setModoModal('login')}>
                    Fazer login
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}