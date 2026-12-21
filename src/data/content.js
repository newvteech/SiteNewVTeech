// Todos os textos do site ficam aqui, para editar sem mexer nos componentes.
// Contatos, equipe e projetos ficam em index.html (window.NEWV_CONFIG),
// para poderem ser trocados até no arquivo pronto, sem recompilar.

import { safeUrl } from '../lib/safeUrl.js';

const cfg = (typeof window !== 'undefined' && window.NEWV_CONFIG) || {};

export const nav = [
  { label: 'Soluções', href: '#servicos' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Processo', href: '#processo' },
  { label: 'Projetos', href: '#projetos', needs: 'projetos' },
  { label: 'Quem somos', href: '#equipe', needs: 'equipe' },
  { label: 'Contato', href: '#contato' },
];

export const hero = {
  badgePill: 'Software sob medida',
  badgeText: 'Sistemas, sites e automações para pequenas empresas',
  titleTop: 'Sistemas, sites e automações',
  titleAccent: 'para sua empresa sem retrabalho.',
  lead:
    'A NewV cria soluções sob medida para organizar processos, registrar informações, atender clientes e eliminar tarefas manuais. Começamos pelo problema da sua operação e construímos a ferramenta certa para resolvê-lo.',
  primaryCta: { label: 'Quero o diagnóstico grátis', href: '#diagnostico' },
  secondaryCta: { label: 'Ver soluções', href: '#servicos' },
  hint: 'Passe o mouse e clique na nuvem',
  hintTouch: 'Toque na nuvem',
};

export const stack = ['Sistemas sob medida', 'Sites profissionais', 'Automação de processos', 'Cadastros e registros', 'Agendamentos', 'Integrações', 'Painéis e relatórios'];

export const services = {
  eyebrow: 'Soluções',
  title: ['O que ', 'construímos'],
  sub: 'Tecnologia aplicada ao problema certo: menos planilha, menos retrabalho e mais controle da operação.',
  items: [
    { icon: 'code', title: 'Sistemas sob medida', text: 'Cadastros, registros, agendamentos, controles internos e painéis feitos para a rotina da sua empresa, sem depender de planilhas confusas.' },
    { icon: 'layout', title: 'Sites profissionais', text: 'Sites e landing pages que apresentam sua empresa com clareza, transmitem confiança e facilitam o contato de novos clientes.' },
    { icon: 'flow', title: 'Automação de processos', text: 'Eliminamos tarefas repetitivas e conectamos etapas da operação, incluindo atendimento e notificações pelo WhatsApp quando fizer sentido.' },
    { icon: 'plug', title: 'Integrações e relatórios', text: 'Ligamos ferramentas, organizamos os dados e criamos painéis para você acompanhar a operação sem montar relatório na mão.' },
  ],
};

export const diagnostic = {
  eyebrow: 'Diagnóstico gratuito',
  title: ['30 minutos para descobrir ', 'onde sua operação perde tempo'],
  sub: 'Uma conversa por vídeo ou pelo WhatsApp, sem custo e sem compromisso.',
  bullets: [
    'Mapeamos o processo que hoje gera atraso, erro ou retrabalho.',
    'Mostramos se a solução é um sistema, um site, uma automação ou uma combinação deles.',
    'Você sai com os próximos passos claros, contratando a NewV ou não.',
  ],
  cta: 'Agendar meu diagnóstico',
  whatsappMessage: 'Olá, NewV! Quero agendar o diagnóstico gratuito de 30 minutos.',
};

export const process = {
  eyebrow: 'Processo',
  title: ['Do diagnóstico ', 'à solução no ar'],
  sub: 'Etapas curtas e claras, do primeiro contato à ferramenta funcionando na rotina da sua equipe.',
  steps: [
    { title: 'Diagnóstico', text: 'Em 30 minutos, entendemos o problema, o processo atual e o resultado que você precisa alcançar.' },
    { title: 'Proposta e protótipo', text: 'Definimos escopo, prazo e investimento e validamos a solução antes de construir tudo.' },
    { title: 'Desenvolvimento', text: 'Construímos por etapas, com acompanhamento e validação de quem vai usar no dia a dia.' },
    { title: 'Implantação e ajustes', text: 'Colocamos no ar, orientamos sua equipe e refinamos com base no uso real.' },
  ],
};

export const projects = {
  eyebrow: 'Projetos',
  title: ['Veja ', 'funcionando'],
  sub: 'Demonstrações dos tipos de solução que construímos.',
  items: Array.isArray(cfg.projetos)
    ? cfg.projetos
        .filter((p) => p && p.titulo)
        .map((p) => ({ ...p, video: safeUrl(p.video), imagem: safeUrl(p.imagem, { image: true }) }))
    : [],
};

export const team = {
  eyebrow: 'Quem somos',
  title: ['Quem vai construir ', 'a sua solução'],
  sub: 'Sem intermediários: você fala direto com quem constrói.',
  members: Array.isArray(cfg.equipe)
    ? cfg.equipe
        .filter((m) => m && m.nome)
        .map((m) => ({ ...m, foto: safeUrl(m.foto, { image: true }), linkedin: safeUrl(m.linkedin) }))
    : [],
};

export const differentials = {
  eyebrow: 'Diferencial',
  title: ['Por que a ', 'NewV'],
  sub: 'Somos pequenos de propósito, e isso significa atenção real a cada cliente.',
  items: [
    { title: 'Problema antes da tecnologia', text: 'Não empurramos uma ferramenta pronta. Primeiro entendemos a dor e só então definimos a solução.' },
    { title: 'Direto com quem constrói', text: 'Sem camadas de atendimento. Você fala com quem desenvolve o seu sistema, site ou automação.' },
    { title: 'Transparência total', text: 'Custo, prazo e limitações claros desde a primeira conversa.' },
  ],
};

export const contact = {
  eyebrow: 'Contato',
  title: ['Vamos ', 'conversar?'],
  sub: 'Conte qual processo hoje toma tempo, gera erro ou trava o crescimento da sua empresa. Respondemos pessoalmente.',
};

// Dados da empresa para o aviso de privacidade (preencher quando tiverem CNPJ).
export const company = {
  name: (cfg.empresa && cfg.empresa.nome) || 'NewV',
  cnpj: (cfg.empresa && cfg.empresa.cnpj) || '',
  email: (cfg.empresa && cfg.empresa.email) || '',
};

// WhatsApp da NewV.
// O número fica em index.html (window.NEWV_CONFIG), para poder ser trocado
// até no arquivo pronto, sem recompilar. Se preferir fixar aqui, troque o '' abaixo.
const configured = cfg.whatsapp || '';
export const whatsapp = {
  number: configured || '',
  display: 'WhatsApp da NewV',
  greeting: 'Olá, NewV! Vim pelo site e quero conversar sobre um sistema, site ou automação para minha empresa.',
};

// Instagram da NewV. O link fica em index.html (window.NEWV_CONFIG.instagram).
// Aceita o link completo ou só o @. Se preferir fixar aqui, troque o '' abaixo.
const igRaw = String(cfg.instagram || '').trim();
const igUser = igRaw
  .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
  .replace(/^@/, '')
  .replace(/[/?#].*$/, '')
  .replace(/[^A-Za-z0-9._]/g, ''); // nome de usuário do Instagram: só letras, números, ponto e _
export const instagram = {
  url: igUser ? `https://www.instagram.com/${igUser}/` : '',
  handle: igUser ? `@${igUser}` : '',
};
