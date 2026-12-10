const API_URL = 'http://localhost:8080/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!response.ok) throw new Error(`Erro na requisição: ${response.status}`);
  return response.status === 204 ? null : response.json();
}

export const api = {
  // CRUD 1: Usuárias / Participantes
  listarUsuarias: () => request('/usuarias'),
  salvarUsuaria: (dados) =>
    dados.id
      ? request(`/usuarias/${dados.id}`, { method: 'PUT', body: JSON.stringify(dados) })
      : request('/usuarias', { method: 'POST', body: JSON.stringify(dados) }),
  excluirUsuaria: (id) => request(`/usuarias/${id}`, { method: 'DELETE' }),

  // CRUD 2: Metas / Jornada
  listarMetas: () => request('/metas'),
  criarMeta: (meta) => request('/metas', { method: 'POST', body: JSON.stringify(meta) }),
  atualizarMeta: (id, meta) => request(`/metas/${id}`, { method: 'PUT', body: JSON.stringify(meta) }),
  excluirMeta: (id) => request(`/metas/${id}`, { method: 'DELETE' }),

  // CRUD 3: Oportunidades e Inscrições
  listarOportunidades: () => request('/oportunidades'),
  criarOportunidade: (opp) => request('/oportunidades', { method: 'POST', body: JSON.stringify(opp) }),
  atualizarOportunidade: (id, opp) => request(`/oportunidades/${id}`, { method: 'PUT', body: JSON.stringify(opp) }),
  excluirOportunidade: (id) => request(`/oportunidades/${id}`, { method: 'DELETE' }),
  inscrever: (usuariaId, oportunidadeId) =>
    request('/inscricoes', {
      method: 'POST',
      body: JSON.stringify({ usuariaId, oportunidadeId }),
    }),
};