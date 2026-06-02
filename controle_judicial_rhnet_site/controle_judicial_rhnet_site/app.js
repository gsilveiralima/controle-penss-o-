const statuses = [
  'Pendente',
  'Em revisão',
  'Aguardando dados',
  'Pronto para lançamento',
  'Lançado no RHNET',
  'Cancelado no RHNET',
  'Despachado',
  'Concluído',
  'Suspenso'
];

const statusClass = status => 'status-' + status
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/º/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

let processos = [
  { id: 1, nome: 'Servidor Fictício Alfa', cpf: '***.***.001-**', processo: '0000001-00.2026.8.09.0001', sei: '202600000000001', status: 'Pendente', origem: 'SEI', responsavel: 'CB SILVEIRA', data: '2026-06-01', obs: 'Aguardando conferência da decisão judicial.' },
  { id: 2, nome: 'Servidor Fictício Bravo', cpf: '***.***.002-**', processo: '0000002-00.2026.8.09.0001', sei: '202600000000002', status: 'Em revisão', origem: 'E-mail', responsavel: 'CB SILVEIRA', data: '2026-06-01', obs: 'Validar rubrica e base de cálculo.' },
  { id: 3, nome: 'Servidor Fictício Charlie', cpf: '***.***.003-**', processo: '0000003-00.2026.8.09.0001', sei: '202600000000003', status: 'Aguardando dados', origem: 'SEI e E-mail', responsavel: '', data: '', obs: 'Falta informação complementar para lançamento.' },
  { id: 4, nome: 'Servidor Fictício Delta', cpf: '***.***.004-**', processo: '0000004-00.2026.8.09.0001', sei: '202600000000004', status: 'Pronto para lançamento', origem: 'SEI', responsavel: 'CB SILVEIRA', data: '2026-06-02', obs: 'Dados essenciais conferidos.' },
  { id: 5, nome: 'Servidor Fictício Echo', cpf: '***.***.005-**', processo: '0000005-00.2026.8.09.0001', sei: '202600000000005', status: 'Lançado no RHNET', origem: 'SEI', responsavel: 'CB SILVEIRA', data: '2026-06-02', obs: 'Lançamento simulado registrado.' },
  { id: 6, nome: 'Servidor Fictício Foxtrot', cpf: '***.***.006-**', processo: '0000006-00.2026.8.09.0001', sei: '202600000000006', status: 'Cancelado no RHNET', origem: 'E-mail', responsavel: 'CB SILVEIRA', data: '2026-06-02', obs: 'Cancelamento simulado.' },
  { id: 7, nome: 'Servidor Fictício Golf', cpf: '***.***.007-**', processo: '0000007-00.2026.8.09.0001', sei: '202600000000007', status: 'Despachado', origem: 'SEI', responsavel: 'CB SILVEIRA', data: '2026-06-03', obs: 'Resposta encaminhada no SEI.' },
  { id: 8, nome: 'Servidor Fictício Hotel', cpf: '***.***.008-**', processo: '0000008-00.2026.8.09.0001', sei: '202600000000008', status: 'Concluído', origem: 'SEI e E-mail', responsavel: 'CB SILVEIRA', data: '2026-06-03', obs: 'Fluxo finalizado.' },
  { id: 9, nome: 'Servidor Fictício India', cpf: '***.***.009-**', processo: '0000009-00.2026.8.09.0001', sei: '202600000000009', status: 'Suspenso', origem: 'Não confirmado', responsavel: '', data: '', obs: 'Aguardando validação formal.' },
  { id: 10, nome: 'Servidor Fictício Juliet', cpf: '***.***.010-**', processo: '0000010-00.2026.8.09.0001', sei: '202600000000010', status: 'Pendente', origem: 'SEI', responsavel: '', data: '', obs: '' },
  { id: 11, nome: 'Servidor Fictício Kilo', cpf: '***.***.011-**', processo: '0000011-00.2026.8.09.0001', sei: '202600000000011', status: 'Em revisão', origem: 'E-mail', responsavel: 'CB SILVEIRA', data: '2026-06-04', obs: '' },
  { id: 12, nome: 'Servidor Fictício Lima', cpf: '***.***.012-**', processo: '0000012-00.2026.8.09.0001', sei: '202600000000012', status: 'Concluído', origem: 'SEI', responsavel: 'CB SILVEIRA', data: '2026-06-04', obs: 'Finalizado.' }
];

const matrixRows = [
  ['1', 'ChatGPT', 'Análise de ofícios, decisões, minutas, checklists e respostas institucionais', 'Extrair comando judicial, sugerir providência e revisar despacho', 'Revisão humana obrigatória'],
  ['2', 'NotebookLM', 'Estudo de PDFs, normas e documentos anexados', 'Consultar decisões longas e normas internas', 'Não usar como fonte única para ato administrativo'],
  ['3', 'Gemini', 'Apoio geral, síntese e integração Google', 'Síntese complementar e rascunhos rápidos', 'Conferir precisão dos dados'],
  ['4', 'n8n', 'Automações internas com e-mail, planilha, formulário e API', 'Capturar entrada e atualizar controle', 'Exigir controle de acesso e logs'],
  ['5', 'Make', 'Automações rápidas No/Low Code', 'Fluxos simples e notificações', 'Evitar dados sensíveis em cenários públicos'],
  ['6', 'Gamma', 'Apresentações institucionais e capacitações', 'Treinamentos sobre fluxo SEI/RHNET', 'Não incluir casos reais'],
  ['7', 'Julius / GPTExcel', 'Planilhas, dados, conferências e indicadores', 'Auditar status, duplicidade e pendências', 'Validar fórmulas e dados'],
  ['8', 'Tactiq / Fireflies / Turboscribe', 'Transcrição e atas de reuniões', 'Registrar alinhamentos e reuniões', 'Cuidado com dados pessoais em áudio'],
  ['9', 'Lovable / Bolt / Cursor', 'Protótipos de sistemas internos', 'Evoluir painel para sistema real', 'Separar protótipo de produção'],
  ['10', 'GPT focado no anexo / Jurídico AI', 'Apoio em leitura jurídica e compliance', 'Conferência jurídica auxiliar', 'Não substitui parecer ou decisão humana']
];

let selectedProcessId = 1;

function showPage(page) {
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  document.querySelector(`#page-${page}`).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.page === page));
  if (page === 'dashboard') renderDashboard();
  if (page === 'processos') renderProcessTable();
}

function renderStatusOptions() {
  const filter = document.getElementById('statusFilter');
  const detail = document.getElementById('detailStatus');
  statuses.forEach(status => {
    const opt = new Option(status, status);
    filter.add(opt.cloneNode(true));
    detail.add(opt);
  });
}

function badge(status) {
  return `<span class="badge ${statusClass(status)}">${status}</span>`;
}

function renderDashboard() {
  const kpiGrid = document.getElementById('kpiGrid');
  const counts = Object.fromEntries(statuses.map(s => [s, processos.filter(p => p.status === s).length]));
  const total = processos.length;
  const cards = [['Total de Processos', total], ...statuses.map(s => [s, counts[s]])];
  kpiGrid.innerHTML = cards.map(([label, value]) => `<article class="kpi-card"><span>${label}</span><strong>${value}</strong></article>`).join('');

  const bars = document.getElementById('statusBars');
  bars.innerHTML = statuses.map(s => {
    const pct = total ? Math.round((counts[s] / total) * 100) : 0;
    return `<div class="status-bar-row"><span>${s}</span><div class="bar-track"><div class="bar-fill ${statusClass(s)}" style="width:${pct}%"></div></div><strong>${counts[s]}</strong></div>`;
  }).join('');

  document.getElementById('attentionList').innerHTML = processos
    .filter(p => ['Pendente', 'Aguardando dados'].includes(p.status))
    .slice(0, 6)
    .map(p => `<div class="attention-item"><strong>${p.nome}</strong><span>${p.processo} · ${p.status}</span></div>`)
    .join('') || '<p>Nenhuma pendência crítica simulada.</p>';
}

function filteredProcessos() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const status = document.getElementById('statusFilter').value;
  return processos.filter(p => {
    const matchesStatus = status === 'Todos' || p.status === status;
    const haystack = `${p.nome} ${p.cpf} ${p.processo} ${p.sei}`.toLowerCase();
    return matchesStatus && haystack.includes(q);
  });
}

function renderProcessTable() {
  const body = document.getElementById('processTableBody');
  body.innerHTML = filteredProcessos().map(p => `
    <tr>
      <td><strong>${p.nome}</strong></td>
      <td>${p.cpf}</td>
      <td>${p.processo}</td>
      <td>${p.sei}</td>
      <td>${badge(p.status)}</td>
      <td class="row-actions">
        <button class="icon-button" onclick="openDetail(${p.id})">Ver</button>
        <select class="input" onchange="quickStatus(${p.id}, this.value)">${statuses.map(s => `<option ${s === p.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
      </td>
    </tr>
  `).join('');
}

function openDetail(id) {
  selectedProcessId = id;
  const p = processos.find(item => item.id === id);
  document.getElementById('detailNome').textContent = p.nome;
  document.getElementById('detailCpf').textContent = p.cpf;
  document.getElementById('detailProcesso').textContent = p.processo;
  document.getElementById('detailSei').textContent = p.sei;
  document.getElementById('detailOrigem').value = p.origem;
  document.getElementById('detailResponsavel').value = p.responsavel;
  document.getElementById('detailData').value = p.data;
  document.getElementById('detailStatus').value = p.status;
  document.getElementById('detailObs').value = p.obs;
  document.getElementById('detailStatusBadge').outerHTML = `<span id="detailStatusBadge" class="badge ${statusClass(p.status)}">${p.status}</span>`;
  renderTimeline(p);
  showPage('detalhe');
}

function renderTimeline(p) {
  const steps = [
    ['Recebido', `Origem: ${p.origem}`],
    ['Triagem inicial', 'Identificação do processo, CPF e SEI'],
    ['Status atual', p.status],
    ['Última revisão', p.data || 'Não informada'],
    ['Responsável', p.responsavel || 'Não informado']
  ];
  document.getElementById('detailTimeline').innerHTML = steps.map(([title, desc]) => `<li><strong>${title}</strong><span>${desc}</span></li>`).join('');
}

function quickStatus(id, status) {
  const p = processos.find(item => item.id === id);
  p.status = status;
  toast('Status atualizado no protótipo.');
  renderProcessTable();
  renderDashboard();
}

function saveDetail() {
  const p = processos.find(item => item.id === selectedProcessId);
  p.origem = document.getElementById('detailOrigem').value;
  p.responsavel = document.getElementById('detailResponsavel').value;
  p.data = document.getElementById('detailData').value;
  p.status = document.getElementById('detailStatus').value;
  p.obs = document.getElementById('detailObs').value;
  toast('Alteração salva no protótipo.');
  openDetail(p.id);
}

function renderMatrix() {
  document.getElementById('matrixBody').innerHTML = matrixRows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');
}

function toast(text) {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-page]').forEach(btn => btn.addEventListener('click', () => showPage(btn.dataset.page)));
document.querySelectorAll('[data-page-target]').forEach(btn => btn.addEventListener('click', () => showPage(btn.dataset.pageTarget)));
document.getElementById('searchInput').addEventListener('input', renderProcessTable);
document.getElementById('statusFilter').addEventListener('change', renderProcessTable);
document.getElementById('saveDetail').addEventListener('click', saveDetail);
document.getElementById('btnNovoProcesso').addEventListener('click', () => toast('Cadastro simulado. Em produção, abriria formulário de novo processo.'));
document.getElementById('fakeImportButton').addEventListener('click', () => toast('Importação simulada. Nenhum arquivo real foi processado.'));

renderStatusOptions();
renderDashboard();
renderProcessTable();
renderMatrix();
