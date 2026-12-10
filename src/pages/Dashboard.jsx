import React, { useState } from 'react';
import './Dashboard.css';

const INITIAL_GOALS = [
  { id: 1, text: 'Atualizar meu perfil profissional', completed: true },
  { id: 2, text: 'Concluir o curso de Desenvolvimento Web', completed: true },
  { id: 3, text: 'Criar um portfólio de projetos', completed: false },
  { id: 4, text: 'Participar de um evento de tecnologia', completed: false },
  { id: 5, text: 'Conquistar uma nova oportunidade', completed: false },
];

const QUICK_ACCESS_CARDS = [
  {
    id: 'perfil',
    title: 'Meu Perfil',
    desc: 'Conheça e destaque suas habilidades',
    variant: 'plum',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
      </svg>
    ),
  },
  {
    id: 'jornada',
    title: 'Minha Jornada',
    desc: 'Defina suas metas e acompanhe seu progresso',
    variant: 'sage',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    id: 'oportunidades',
    title: 'Oportunidades',
    desc: 'Descubra vagas, cursos e eventos',
    variant: 'plum',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6 0h-4V4h4v2z" />
      </svg>
    ),
  },
  {
    id: 'progresso',
    title: 'Meu Progresso',
    desc: 'Veja o quanto você já avançou',
    variant: 'sage',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="22" height="22">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
        <path d="M4 21h16" />
      </svg>
    ),
  },
];

const INITIAL_OPPORTUNITIES = [
  {
    id: 1,
    title: 'Desenvolvedora Frontend Júnior',
    subtitle: 'Empresa TechFuturo • Remoto',
    badge: 'Nova',
    badgeType: 'neutral',
    inscrita: false,
  },
  {
    id: 2,
    title: 'Curso gratuito: Introdução ao React',
    subtitle: 'Plataforma EduTech',
    badge: 'Gratuito',
    badgeType: 'sage',
    inscrita: true,
  },
  {
    id: 3,
    title: 'Mentoria para Mulheres em Tech',
    subtitle: 'Instituto InovaMulher',
    badge: 'Mentoria',
    badgeType: 'rose',
    inscrita: false,
  },
];

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '10px',
  border: '1px solid #D8C8D6',
  fontSize: '0.95rem',
  marginBottom: '12px',
  boxSizing: 'border-box',
};

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState('inicio');

  // --- CRUD 1: USUÁRIAS / PERFIL ---
  const [usuarias, setUsuarias] = useState([
    { id: 1, nome: 'Participante Nova Rota', email: 'contato@novarotatech.com.br', areaInteresse: 'Desenvolvimento Full-Stack', nivel: 'Em transição de carreira' },
  ]);
  const [perfilForm, setPerfilForm] = useState({ id: null, nome: '', email: '', areaInteresse: '', nivel: '' });

  const handleSalvarPerfil = (e) => {
    e.preventDefault();
    if (!perfilForm.nome.trim() || !perfilForm.email.trim()) return;
    if (perfilForm.id) {
      setUsuarias((prev) => prev.map((u) => (u.id === perfilForm.id ? perfilForm : u)));
    } else {
      setUsuarias((prev) => [...prev, { ...perfilForm, id: Date.now() }]);
    }
    setPerfilForm({ id: null, nome: '', email: '', areaInteresse: '', nivel: '' });
  };

  const handleExcluirPerfil = (id) => {
    setUsuarias((prev) => prev.filter((u) => u.id !== id));
  };

  // --- CRUD 2: METAS DA JORNADA ---
  const [goals, setGoals] = useState(INITIAL_GOALS);
  const [novaMetaText, setNovaMetaText] = useState('');
  const [editandoMetaId, setEditandoMetaId] = useState(null);

  const toggleGoal = (id) => {
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, completed: !goal.completed } : goal))
    );
  };

  const handleSalvarMeta = (e) => {
    e.preventDefault();
    if (!novaMetaText.trim()) return;
    if (editandoMetaId) {
      setGoals((prev) => prev.map((g) => (g.id === editandoMetaId ? { ...g, text: novaMetaText } : g)));
      setEditandoMetaId(null);
    } else {
      setGoals((prev) => [...prev, { id: Date.now(), text: novaMetaText, completed: false }]);
    }
    setNovaMetaText('');
  };

  const handleExcluirMeta = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  // --- CRUD 3: OPORTUNIDADES E INSCRIÇÕES ---
  const [opportunities, setOpportunities] = useState(INITIAL_OPPORTUNITIES);
  const [oppForm, setOppForm] = useState({ id: null, title: '', subtitle: '', badge: 'Nova', badgeType: 'neutral' });

  const handleSalvarOpp = (e) => {
    e.preventDefault();
    if (!oppForm.title.trim() || !oppForm.subtitle.trim()) return;
    if (oppForm.id) {
      setOpportunities((prev) => prev.map((o) => (o.id === oppForm.id ? { ...o, ...oppForm } : o)));
    } else {
      setOpportunities((prev) => [...prev, { ...oppForm, id: Date.now(), inscrita: false }]);
    }
    setOppForm({ id: null, title: '', subtitle: '', badge: 'Nova', badgeType: 'neutral' });
  };

  const toggleInscricao = (id) => {
    setOpportunities((prev) =>
      prev.map((o) => (o.id === id ? { ...o, inscrita: !o.inscrita } : o))
    );
  };

  const handleExcluirOpp = (id) => {
    setOpportunities((prev) => prev.filter((o) => o.id !== id));
  };

  const completedCount = goals.filter((g) => g.completed).length;
  const progressPercent = goals.length > 0 ? (completedCount / goals.length) * 100 : 0;

  return (
    <div className="nrt-layout">
      {/* SIDEBAR */}
      <aside className="nrt-sidebar">
        <div className="nrt-brand">
          <div className="nrt-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 64 56" width="58" height="50" fill="none">
              <path
                d="M22 44C14 38 12 24 20 14C26 7 37 6 43 13C46 17 45 22 47 25C49 28 48 31 45 32C45 36 42 39 38 39H35V46H22V44Z"
                fill="#F5EAE6"
                fillOpacity="0.92"
              />
              <path
                d="M12 43C24 41 38 35 51 22M51 22H42M51 22V31"
                stroke="#E07A5F"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="nrt-brand-title">
            Nova Rota
            <br />
            Tech
          </h1>
          <p className="nrt-brand-subtitle">
            Sua próxima fase
            <br />
            começa agora
          </p>
        </div>

        <nav className="nrt-nav">
          {[
            { id: 'inicio', label: 'Início' },
            { id: 'perfil', label: 'Meu Perfil' },
            { id: 'jornada', label: 'Minha Jornada' },
            { id: 'oportunidades', label: 'Oportunidades' },
            { id: 'progresso', label: 'Meu Progresso' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nrt-nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span className="nrt-nav-dot" />
              <span>{item.label}</span>
            </button>
          ))}

          <div className="nrt-nav-divider" />

          <button
            type="button"
            className="nrt-nav-item nrt-logout"
            onClick={() => setActiveNav('inicio')}
          >
            <span className="nrt-nav-dot" />
            <span>Sair</span>
          </button>
        </nav>

        <div className="nrt-sidebar-footer">
          <div className="nrt-wave-coral" />
          <div className="nrt-wave-plum" />
          <p className="nrt-manifesto">
            Aprender.
            <br />
            Planejar.
            <br />
            Conquistar.
          </p>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="nrt-main">
        {/* TOPBAR */}
        <header className="nrt-topbar">
          {activeNav !== 'inicio' && (
            <button
              type="button"
              className="nrt-btn-outline"
              onClick={() => setActiveNav('inicio')}
              style={{ marginRight: 'auto' }}
            >
              ← Voltar ao Início
            </button>
          )}
          <button className="nrt-notif-btn" aria-label="Notificações">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="nrt-notif-badge">2</span>
          </button>
        </header>

        {/* ================= VISÃO 1: INÍCIO (DASHBOARD PRINCIPAL) ================= */}
        {activeNav === 'inicio' && (
          <>
            <section className="nrt-hero">
              <div className="nrt-hero-content">
                <h2>
                  Bem-vinda à
                  <br />
                  Nova Rota Tech!
                </h2>
                <p>
                  Sua <strong>experiência</strong> é o ponto de partida
                  <br />
                  para uma nova carreira.
                </p>
                <button
                  type="button"
                  className="nrt-btn-primary"
                  onClick={() => setActiveNav('jornada')}
                >
                  <span>Explore sua jornada</span>
                  <span>→</span>
                </button>
              </div>

              <div className="nrt-hero-quote">
                <span>Você pode</span>
                <span>ir ainda mais longe!</span>
                <svg viewBox="0 0 180 20" width="170" height="18" fill="none">
                  <path
                    d="M4 15C55 5 120 3 176 7"
                    stroke="#2D142C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </section>

            <section className="nrt-quick-grid">
              {QUICK_ACCESS_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  className="nrt-quick-card"
                  onClick={() => setActiveNav(card.id)}
                >
                  <div className={`nrt-quick-icon ${card.variant}`}>{card.icon}</div>
                  <div className="nrt-quick-text">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                  <span className="nrt-card-arrow">→</span>
                </button>
              ))}
            </section>

            <section className="nrt-middle-grid">
              <div className="nrt-panel">
                <div className="nrt-panel-header">
                  <div className="nrt-panel-title">
                    <h3>Minha Jornada Profissional</h3>
                  </div>
                  <span className="nrt-meta-counter">
                    {completedCount} de {goals.length} metas
                  </span>
                </div>

                <div className="nrt-progress-track">
                  <div className="nrt-progress-fill" style={{ width: `${progressPercent}%` }} />
                </div>

                <ul className="nrt-checklist">
                  {goals.slice(0, 5).map((goal) => (
                    <li key={goal.id}>
                      <label className="nrt-check-item">
                        <input
                          type="checkbox"
                          checked={goal.completed}
                          onChange={() => toggleGoal(goal.id)}
                        />
                        <span className="nrt-custom-checkbox">{goal.completed && '✓'}</span>
                        <span className={goal.completed ? 'completed' : ''}>{goal.text}</span>
                      </label>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="nrt-btn-outline"
                  onClick={() => setActiveNav('jornada')}
                >
                  <span>Gerenciar metas (CRUD)</span>
                  <span>→</span>
                </button>
              </div>

              <div className="nrt-panel">
                <div className="nrt-panel-header">
                  <div className="nrt-panel-title">
                    <h3>Oportunidades em Destaque</h3>
                  </div>
                  <button
                    type="button"
                    className="nrt-link-btn"
                    onClick={() => setActiveNav('oportunidades')}
                  >
                    Gerenciar todas →
                  </button>
                </div>

                <div className="nrt-opp-list">
                  {opportunities.slice(0, 3).map((opp) => (
                    <div key={opp.id} className="nrt-opp-card">
                      <div className="nrt-opp-info">
                        <h4>{opp.title}</h4>
                        <p>{opp.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        className={`nrt-badge ${opp.inscrita ? 'sage' : opp.badgeType}`}
                        style={{ border: 'none', cursor: 'pointer' }}
                        onClick={() => toggleInscricao(opp.id)}
                      >
                        {opp.inscrita ? 'Inscrita ✓' : opp.badge}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= VISÃO 2: CRUD 1 - MEU PERFIL / PARTICIPANTES ================= */}
        {activeNav === 'perfil' && (
          <section className="nrt-middle-grid">
            <div className="nrt-panel">
              <div className="nrt-panel-header">
                <h3>{perfilForm.id ? 'Editar Perfil' : 'Cadastrar Participante'}</h3>
              </div>
              <form onSubmit={handleSalvarPerfil}>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Nome completo"
                  value={perfilForm.nome}
                  onChange={(e) => setPerfilForm({ ...perfilForm, nome: e.target.value })}
                  required
                />
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="E-mail"
                  value={perfilForm.email}
                  onChange={(e) => setPerfilForm({ ...perfilForm, email: e.target.value })}
                  required
                />
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Área de interesse (ex: Back-end Java, Front-end React)"
                  value={perfilForm.areaInteresse}
                  onChange={(e) => setPerfilForm({ ...perfilForm, areaInteresse: e.target.value })}
                />
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Momento atual (ex: Estudante ADS, Em transição)"
                  value={perfilForm.nivel}
                  onChange={(e) => setPerfilForm({ ...perfilForm, nivel: e.target.value })}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" className="nrt-btn-primary">
                    {perfilForm.id ? 'Salvar Alterações' : 'Cadastrar Perfil'}
                  </button>
                  {perfilForm.id && (
                    <button
                      type="button"
                      className="nrt-btn-outline"
                      onClick={() => setPerfilForm({ id: null, nome: '', email: '', areaInteresse: '', nivel: '' })}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="nrt-panel">
              <div className="nrt-panel-header">
                <h3>Perfis Cadastrados ({usuarias.length})</h3>
              </div>
              <div className="nrt-opp-list">
                {usuarias.map((u) => (
                  <div key={u.id} className="nrt-opp-card" style={{ justifyContent: 'space-between' }}>
                    <div className="nrt-opp-info">
                      <h4>{u.nome}</h4>
                      <p>{u.email} • {u.areaInteresse}</p>
                      <small style={{ color: '#6b5b6e' }}>{u.nivel}</small>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button type="button" className="nrt-btn-outline" onClick={() => setPerfilForm(u)}>
                        Editar
                      </button>
                      <button
                        type="button"
                        className="nrt-btn-outline"
                        style={{ color: '#c0392b', borderColor: '#c0392b' }}
                        onClick={() => handleExcluirPerfil(u.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= VISÃO 3: CRUD 2 - MINHA JORNADA / METAS ================= */}
        {activeNav === 'jornada' && (
          <section className="nrt-panel">
            <div className="nrt-panel-header">
              <h3>Gerenciar Metas da Jornada</h3>
              <span className="nrt-meta-counter">{completedCount} de {goals.length} concluídas</span>
            </div>

            <form onSubmit={handleSalvarMeta} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <input
                style={{ ...inputStyle, marginBottom: 0 }}
                type="text"
                placeholder="Digite uma nova meta para sua transição tech..."
                value={novaMetaText}
                onChange={(e) => setNovaMetaText(e.target.value)}
                required
              />
              <button type="submit" className="nrt-btn-primary" style={{ whiteSpace: 'nowrap' }}>
                {editandoMetaId ? 'Salvar' : '+ Adicionar Meta'}
              </button>
            </form>

            <ul className="nrt-checklist">
              {goals.map((goal) => (
                <li key={goal.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="nrt-check-item">
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      onChange={() => toggleGoal(goal.id)}
                    />
                    <span className="nrt-custom-checkbox">{goal.completed && '✓'}</span>
                    <span className={goal.completed ? 'completed' : ''}>{goal.text}</span>
                  </label>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="nrt-link-btn"
                      onClick={() => {
                        setEditandoMetaId(goal.id);
                        setNovaMetaText(goal.text);
                      }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="nrt-link-btn"
                      style={{ color: '#c0392b' }}
                      onClick={() => handleExcluirMeta(goal.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ================= VISÃO 4: CRUD 3 - OPORTUNIDADES E INSCRIÇÕES ================= */}
        {activeNav === 'oportunidades' && (
          <section className="nrt-middle-grid">
            <div className="nrt-panel">
              <div className="nrt-panel-header">
                <h3>{oppForm.id ? 'Editar Oportunidade' : 'Cadastrar Oportunidade'}</h3>
              </div>
              <form onSubmit={handleSalvarOpp}>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Título da vaga, curso ou mentoria"
                  value={oppForm.title}
                  onChange={(e) => setOppForm({ ...oppForm, title: e.target.value })}
                  required
                />
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Instituição e modalidade (ex: Empresa X • Remoto)"
                  value={oppForm.subtitle}
                  onChange={(e) => setOppForm({ ...oppForm, subtitle: e.target.value })}
                  required
                />
                <select
                  style={inputStyle}
                  value={oppForm.badge}
                  onChange={(e) =>
                    setOppForm({
                      ...oppForm,
                      badge: e.target.value,
                      badgeType: e.target.value === 'Gratuito' ? 'sage' : e.target.value === 'Mentoria' ? 'rose' : 'neutral',
                    })
                  }
                >
                  <option value="Nova">Vaga (Nova)</option>
                  <option value="Gratuito">Curso (Gratuito)</option>
                  <option value="Mentoria">Mentoria</option>
                </select>
                <button type="submit" className="nrt-btn-primary">
                  {oppForm.id ? 'Salvar Alterações' : 'Publicar Oportunidade'}
                </button>
              </form>
            </div>

            <div className="nrt-panel">
              <div className="nrt-panel-header">
                <h3>Todas as Oportunidades ({opportunities.length})</h3>
              </div>
              <div className="nrt-opp-list">
                {opportunities.map((opp) => (
                  <div key={opp.id} className="nrt-opp-card" style={{ justifyContent: 'space-between' }}>
                    <div className="nrt-opp-info">
                      <h4>{opp.title}</h4>
                      <p>{opp.subtitle}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <button
                        type="button"
                        className={`nrt-badge ${opp.inscrita ? 'sage' : opp.badgeType}`}
                        style={{ border: 'none', cursor: 'pointer' }}
                        onClick={() => toggleInscricao(opp.id)}
                      >
                        {opp.inscrita ? 'Inscrita ✓' : 'Inscrever-se'}
                      </button>
                      <button type="button" className="nrt-link-btn" onClick={() => setOppForm(opp)}>
                        Editar
                      </button>
                      <button
                        type="button"
                        className="nrt-link-btn"
                        style={{ color: '#c0392b' }}
                        onClick={() => handleExcluirOpp(opp.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= VISÃO 5: MEU PROGRESSO ================= */}
        {activeNav === 'progresso' && (
          <section className="nrt-panel">
            <h3>Resumo do Seu Progresso</h3>
            <p style={{ margin: '10px 0 18px' }}>
              Você concluiu <strong>{completedCount} de {goals.length} metas</strong> ({Math.round(progressPercent)}%) e está inscrita em{' '}
              <strong>{opportunities.filter((o) => o.inscrita).length} oportunidade(s)</strong>.
            </p>
            <div className="nrt-progress-track">
              <div className="nrt-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </section>
        )}

        {/* BANNER DE RODAPÉ */}
        <footer className="nrt-bottom-banner">
          <div className="nrt-banner-left">
            <div className="nrt-target-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="32" height="32">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                <path d="M18.5 5.5L13 11" />
              </svg>
            </div>
            <div>
              <h3>Continue evoluindo!</h3>
              <p>Você está construindo uma nova história. E nós estamos aqui para apoiar você.</p>
            </div>
          </div>

          <button
            type="button"
            className="nrt-btn-dark"
            onClick={() => setActiveNav('oportunidades')}
          >
            <span>Acessar dicas e recursos</span>
            <span>→</span>
          </button>
        </footer>
      </main>
    </div>
  );
}