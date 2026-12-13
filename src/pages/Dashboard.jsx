import React, { useState, useEffect } from 'react';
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
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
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
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
      </svg>
    ),
  },
  {
    id: 'oportunidades',
    title: 'Oportunidades',
    desc: 'Descubra vagas, cursos e eventos',
    variant: 'plum',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" width="22" height="22">
        <path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 7h4v4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 21h16" strokeLinecap="round" />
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

const NAV_ITEMS = [
  {
    id: 'inicio',
    label: 'Início',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    ),
  },
  {
    id: 'perfil',
    label: 'Meu Perfil',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 'jornada',
    label: 'Minha Jornada',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    id: 'oportunidades',
    label: 'Oportunidades',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    id: 'progresso',
    label: 'Meu Progresso',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <rect x="4" y="14" width="3.5" height="6" rx="1" />
        <rect x="10.25" y="10" width="3.5" height="10" rx="1" />
        <rect x="16.5" y="5" width="3.5" height="15" rx="1" />
      </svg>
    ),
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

const renderOppIcon = (badgeType) => {
  if (badgeType === 'sage') {
    return (
      <div className="nrt-opp-icon" style={{ backgroundColor: '#fcebe4', color: '#e07a5f' }}>
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      </div>
    );
  }
  if (badgeType === 'rose') {
    return (
      <div className="nrt-opp-icon" style={{ backgroundColor: '#f3eaf2', color: '#6b3e67' }}>
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M12.22 19.85c-.18.18-.5.21-.71 0a.504.504 0 0 1 0-.71l3.39-3.39-1.41-1.41-3.39 3.39c-.19.2-.51.19-.71 0a.504.504 0 0 1 0-.71l3.39-3.39-1.41-1.41-3.39 3.39c-.18.18-.5.21-.71 0a.504.504 0 0 1 0-.71l3.39-3.39-1.42-1.41-3.39 3.39c-.18.18-.5.21-.71 0a.513.513 0 0 1 0-.71L9.52 8.4l1.87 1.86c.95.95 2.59.94 3.54 0 .98-.98.98-2.56 0-3.54l-3.39-3.39c-.78-.78-2.05-.78-2.83 0L3.35 8.7c-.78.78-.78 2.05 0 2.83l.59.59-.71.71c-.78.78-.78 2.05 0 2.83l5.66 5.66c.78.78 2.05.78 2.83 0l7.78-7.78c.78-.78.78-2.05 0-2.83l-3.54-3.54c-.78-.78-2.05-.78-2.83 0l-.71.71 2.83 2.83c.39.39.39 1.02 0 1.41-.39.39-1.02.39-1.41 0L11.01 8.3l-1.41 1.41 3.54 3.54c.39.39.39 1.02 0 1.41z" />
        </svg>
      </div>
    );
  }
  return (
    <div className="nrt-opp-icon" style={{ backgroundColor: '#f3eaf2', color: '#4a2545' }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    </div>
  );
};

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState('inicio');

  // --- CRUD 1: USUÁRIAS / PERFIL ---
  const [usuarias, setUsuarias] = useState([]);
  const [perfilForm, setPerfilForm] = useState({
  id: null,
  nome: '',
  email: '',
  areaInteresse: '',
  nivel: ''
});
  const API_URL = "http://localhost:8080/participantes"; // ajuste se a rota no Java tiver /api/participantes

// 1. Carregar os participantes reais do MySQL ao abrir a página
useEffect(() => {
  fetch(API_URL)
    .then((res) => res.json())
    .then((dados) => {
      // Mapeia nivelExperiencia do banco para nivel no formulário
      const formatados = dados.map((item) => ({
        ...item,
        nivel: item.nivelExperiencia || item.nivel || "",
      }));
      setUsuarias(formatados);
    })
    .catch((err) => console.error("Erro ao carregar participantes:", err));
}, []);

// 2. Criar (POST) ou Editar (PUT) no Spring Boot
const handleSalvarPerfil = async (e) => {
  e.preventDefault();
  if (!perfilForm.nome.trim() || !perfilForm.email.trim()) return;

  const payload = {
    nome: perfilForm.nome,
    email: perfilForm.email,
    areaInteresse: perfilForm.areaInteresse,
    nivelExperiencia: perfilForm.nivel,
  };

  try {
    if (perfilForm.id) {
      // EDITAR (PUT)
      const res = await fetch(`${API_URL}/${perfilForm.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const atualizado = await res.json();
        setUsuarias((prev) =>
          prev.map((u) =>
            u.id === perfilForm.id
              ? { ...atualizado, nivel: atualizado.nivelExperiencia || perfilForm.nivel }
              : u
          )
        );
      }
    } else {
      // CADASTRAR (POST)
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const criado = await res.json();
        setUsuarias((prev) => [
          ...prev,
          { ...criado, nivel: criado.nivelExperiencia || perfilForm.nivel },
        ]);
      }
    }
    setPerfilForm({ id: null, nome: "", email: "", areaInteresse: "", nivel: "" });
  } catch (err) {
    console.error("Erro ao salvar participante:", err);
  }
};

// 3. Excluir (DELETE) no Spring Boot
const handleExcluirPerfil = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (res.ok) {
      setUsuarias((prev) => prev.filter((u) => u.id !== id));
    }
  } catch (err) {
    console.error("Erro ao excluir participante:", err);
  }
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

  // --- // --- CRUD 3: OPORTUNIDADES (TRILHAS) E INSCRIÇÕES ---
  const [opportunities, setOpportunities] = useState([]);
  const [inscricoes, setInscricoes] = useState([]);
  const [oppForm, setOppForm] = useState({
    id: null,
    title: '',
    subtitle: '',
    badge: 'Nova',
    badgeType: 'neutral',
  });

  const TRILHAS_URL = 'http://localhost:8080/trilhas';
  const INSCRICOES_URL = 'http://localhost:8080/inscricoes';

  // Carrega trilhas e inscrições reais do MySQL ao abrir
  const carregarOportunidadesEInscricoes = async () => {
    try {
      const [resTrilhas, resInscricoes] = await Promise.all([
        fetch(TRILHAS_URL),
        fetch(INSCRICOES_URL),
      ]);
      const dadosTrilhas = await resTrilhas.json();
      const dadosInscricoes = await resInscricoes.json();

      setInscricoes(dadosInscricoes);

      const participanteAtualId = usuarias[0]?.id || 1;
      const formatadas = dadosTrilhas.map((t) => {
        const insc = dadosInscricoes.find(
          (i) => i.trilha?.id === t.id && i.participante?.id === participanteAtualId
        );
        return {
          id: t.id,
          title: t.titulo,
          subtitle: t.descricao,
          badge: t.nivel || 'Nova',
          badgeType: t.nivel === 'Gratuito' ? 'sage' : 'neutral',
          inscrita: Boolean(insc),
          inscricaoId: insc ? insc.id : null,
        };
      });

      setOpportunities(formatadas);
    } catch (err) {
      console.error('Erro ao carregar trilhas/inscrições:', err);
    }
  };

  useEffect(() => {
    carregarOportunidadesEInscricoes();
  }, [usuarias]);

  // Cadastrar (POST) ou Editar (PUT) Trilha no MySQL
  const handleSalvarOpp = async (e) => {
    e.preventDefault();
    if (!oppForm.title.trim() || !oppForm.subtitle.trim()) return;

    const payload = {
      titulo: oppForm.title,
      descricao: oppForm.subtitle,
      cargaHoraria: 40,
      nivel: oppForm.badge,
    };

    try {
      if (oppForm.id) {
        await fetch(`${TRILHAS_URL}/${oppForm.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch(TRILHAS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setOppForm({ id: null, title: '', subtitle: '', badge: 'Nova', badgeType: 'neutral' });
      carregarOportunidadesEInscricoes();
    } catch (err) {
      console.error('Erro ao salvar oportunidade:', err);
    }
  };

  // Inscrever-se (POST) ou Cancelar Inscrição (DELETE) em /inscricoes
  const toggleInscricao = async (id) => {
    const opp = opportunities.find((o) => o.id === id);
    if (!opp) return;

    const participanteAtualId = usuarias[0]?.id || 1;

    try {
      if (opp.inscrita && opp.inscricaoId) {
        await fetch(`${INSCRICOES_URL}/${opp.inscricaoId}`, { method: 'DELETE' });
      } else {
        await fetch(INSCRICOES_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            dataInscricao: new Date().toISOString().split('T')[0],
            status: 'ATIVA',
            participante: { id: participanteAtualId },
            trilha: { id: opp.id },
          }),
        });
      }
      carregarOportunidadesEInscricoes();
    } catch (err) {
      console.error('Erro ao alterar inscrição:', err);
    }
  };

  // Excluir Trilha (DELETE) no MySQL
  const handleExcluirOpp = async (id) => {
    try {
      await fetch(`${TRILHAS_URL}/${id}`, { method: 'DELETE' });
      carregarOportunidadesEInscricoes();
    } catch (err) {
      console.error('Erro ao excluir oportunidade:', err);
    }
  };

  const completedCount = goals.filter((g) => g.completed).length;
  const progressPercent = goals.length > 0 ? (completedCount / goals.length) * 100 : 0;

  return (
    <div className="nrt-layout">
      {/* SIDEBAR */}
      <aside className="nrt-sidebar">
        <div>
          <div className="nrt-brand" style={{ textAlign: 'center'}}>
  <img
  src="/logo.png"
  alt="Logo Nova Rota Tech"
  style={{
    width: '92px',
    height: 'auto',
    display: 'block',
    margin: '0 auto 10px auto',
    mixBlendMode: 'lighten',
  }}
/>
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
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nrt-nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => setActiveNav(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <button
              type="button"
              className={`nrt-nav-item ${activeNav === 'perfil' ? 'active' : ''}`}
              onClick={() => setActiveNav('perfil')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
              </svg>
              <span>Configurações</span>
            </button>

            <div className="nrt-nav-divider" />

            <button
              type="button"
              className="nrt-nav-item nrt-logout"
              onClick={() => setActiveNav('inicio')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Sair</span>
            </button>
          </nav>
        </div>

        <div className="nrt-sidebar-footer">
          <div className="nrt-wave-coral" />
          <div className="nrt-wave-plum" />
          <div className="nrt-manifesto" style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
            <p style={{ margin: 0 }}>
              Aprender.
              <br />
              Planejar.
              <br />
              Conquistar.
            </p>
            <svg viewBox="0 0 36 36" width="28" height="28" fill="none">
              <path
                d="M18 30C18 30 5 21 5 11.5C5 7.5 8.5 5 12 5C14.8 5 17 6.8 18 9C19 6.8 21.2 5 24 5C27.5 5 31 7.5 31 11.5C31 21 18 30 18 30Z"
                stroke="#f8ece8"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </aside>


      {/* CONTEÚDO PRINCIPAL */}
      <main className="nrt-main">
        {activeNav !== 'inicio' && (
          <header className="nrt-topbar">
            <button
              type="button"
              className="nrt-btn-outline"
              onClick={() => setActiveNav('inicio')}
              style={{ marginRight: 'auto' }}
            >
              ← Voltar ao Início
            </button>
          </header>
        )}

        {/* ================= VISÃO 1: INÍCIO (DASHBOARD PRINCIPAL) ================= */}
        {activeNav === 'inicio' && (
          <>
            <section className="nrt-hero">
              {/* Ondas decorativas coral no fundo do banner */}
              <svg
                viewBox="0 0 500 260"
                fill="none"
                style={{
                  position: 'absolute',
                  right: '140px',
                  top: 0,
                  height: '100%',
                  width: '480px',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              >
                <path
                  d="M40 260C110 180 230 140 290 0H360C330 120 270 195 210 260H40Z"
                  fill="#eb9c80"
                  fillOpacity="0.65"
                />
                <path
                  d="M235 260C295 190 365 110 385 0H460C445 125 385 205 330 260H235Z"
                  fill="#f3c5b4"
                  fillOpacity="0.85"
                />
              </svg>

              <div className="nrt-hero-content" style={{ position: 'relative' }}>
                {/* Tracinhos decorativos perto do título */}
                <svg
                  viewBox="0 0 40 40"
                  width="34"
                  height="34"
                  fill="none"
                  style={{ position: 'absolute', top: '-8px', right: '10px' }}
                >
                  <path d="M8 10L22 28" stroke="#2D142C" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M18 6L28 22" stroke="#2D142C" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M4 22L16 32" stroke="#2D142C" strokeWidth="2.5" strokeLinecap="round" />
                </svg>

                <h2>
                  Bem-vinda à
                  <br />
                  Nova Rota Tech!
                </h2>
                <p>
                  Sua <em>experiência</em> é o ponto de partida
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

              <div className="nrt-hero-visual" />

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
                    <svg viewBox="0 0 24 24" fill="#4a2545" width="20" height="20">
                      <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z" />
                    </svg>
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
                  <span>Ver minha jornada completa</span>
                  <span>→</span>
                </button>
              </div>

              <div className="nrt-panel">
                <div className="nrt-panel-header">
                  <div className="nrt-panel-title">
                    <svg viewBox="0 0 24 24" fill="#e59a3c" width="22" height="22">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <h3>Oportunidades em Destaque</h3>
                  </div>
                  <button
                    type="button"
                    className="nrt-link-btn"
                    onClick={() => setActiveNav('oportunidades')}
                  >
                    Ver todas →
                  </button>
                </div>

                <div className="nrt-opp-list">
                  {opportunities.slice(0, 3).map((opp) => (
                    <div
                      key={opp.id}
                      className="nrt-opp-card"
                      onClick={() => toggleInscricao(opp.id)}
                    >
                      {renderOppIcon(opp.badgeType)}
                      <div className="nrt-opp-info">
                        <h4>{opp.title}</h4>
                        <p>{opp.subtitle}</p>
                      </div>
                      <span className={`nrt-badge ${opp.badgeType}`}>
                        {opp.badge}
                      </span>
                      <span className="nrt-chevron">›</span>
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
                  id="perfil-nome"
                  name="nome"
                  autoComplete="name"
                  style={inputStyle}
                  type="text"
                  placeholder="Nome completo"
                  value={perfilForm.nome}
                  onChange={(e) => setPerfilForm({ ...perfilForm, nome: e.target.value })}
                  required
                />
                <input
                  id="perfil-email"
                  name="email"
                  autoComplete="email"
                  style={inputStyle}
                  type="email"
                  placeholder="E-mail"
                  value={perfilForm.email}
                  onChange={(e) => setPerfilForm({ ...perfilForm, email: e.target.value })}
                  required
                />
                <input
                  id="perfil-area-interesse"
                  name="areaInteresse"
                  style={inputStyle}
                  type="text"
                  placeholder="Área de interesse (ex: Back-end Java, Front-end React)"
                  value={perfilForm.areaInteresse}
                  onChange={(e) => setPerfilForm({ ...perfilForm, areaInteresse: e.target.value })}
                />
                <input
                  id="perfil-nivel"
                  name="nivel"
                  style={inputStyle}
                  type="text"
                  placeholder="Momento atual (ex: Estudante, Em transição de carreira)"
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
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="34" height="34">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                <path d="M19 5L13 11" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3>Continue evoluindo!</h3>
              <p>Você está construindo uma nova história. E nós estamos aqui para apoiar você.</p>
            </div>
          </div>

          <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
            <path d="M22 8L10 22" stroke="#2D142C" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M26 16L12 28" stroke="#2D142C" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M28 25L16 32" stroke="#2D142C" strokeWidth="2.4" strokeLinecap="round" />
          </svg>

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