export const REPORT_LABELS = {
  eyebrow: 'Nova denúncia',
  title: 'Fazer uma denúncia',
  lead: 'Sem cadastro. Nada é enviado até você revisar e confirmar.',
  unavailableTitle: 'Não foi possível carregar o formulário agora',
  unavailableText:
    'Tente de novo em alguns minutos. Se o problema continuar, as categorias e a regra vigente estão sendo atualizadas.',
  back: 'Voltar',
  continue: 'Continuar',
} as const;

export const STEP_LABELS = {
  navigation: 'Etapas da denúncia',
  items: ['O que você viu', 'Perfil, link e código', 'Revisar e enviar'],
  current: (position: number, total: number) => `Etapa ${position} de ${total}`,
} as const;

export const RULE_LABELS = {
  heading: 'Regra vigente',
  since: (date: string) => `Em vigor desde ${date}`,
  source: 'Ler a norma',
  newTab: '(abre em nova aba)',
  copyOnOpen: '(abre em nova aba e copia o texto)',
  copyOnOpenHint: 'Ao abrir, o texto já vai copiado.',
} as const;

export const CATEGORY_STEP_LABELS = {
  legend: 'O que você viu?',
  hint: 'Escolha a opção mais próxima. Cada uma leva aos canais certos.',
  required: 'Escolha uma opção para continuar.',
  notGambling: 'Não é sobre apostas',
  notGamblingDescription: 'Outro problema de consumo, golpe ou serviço público',
} as const;

export const NOT_GAMBLING_LABELS = {
  title: 'Para outros assuntos, há canais melhores',
  lead: 'O Rastro organiza só denúncias sobre apostas e jogos online. Para outros problemas, procure:',
  items: [
    {
      title: 'Problema de consumo',
      text: 'Reclamação contra empresa, compra ou serviço.',
      linkLabel: 'consumidor.gov.br',
      href: 'https://www.consumidor.gov.br/',
    },
    {
      title: 'Serviço ou órgão público',
      text: 'Denúncia, reclamação ou sugestão ao governo federal.',
      linkLabel: 'Fala.BR',
      href: 'https://falabr.cgu.gov.br/web/home',
    },
    {
      title: 'Golpe ou crime',
      text: 'Registre um boletim de ocorrência na delegacia eletrônica do seu estado.',
      linkLabel: null,
      href: null,
    },
  ],
  chooseAgain: 'Escolher outra opção',
} as const;

export const TARGETS_LABELS = {
  title: 'Perfil, link e código promocional',
  lead: 'Preencha o que tiver. Pelo menos um dos três já ajuda os órgãos a agir.',
  profileLegend: 'Perfil que divulgou',
  platformLegend: 'Plataforma',
  handle: 'Nome do perfil',
  handlePlaceholder: '@perfil',
  profileUrl: 'Link do perfil (opcional)',
  linksLegend: 'Links divulgados',
  linksHint: 'Da casa de apostas, de cadastro ou encurtados.',
  linkLabel: (position: number) => `Link ${position}`,
  addLink: 'Adicionar outro link',
  removeLink: (position: number) => `Remover link ${position}`,
  promoLegend: 'Códigos promocionais',
  promoHint: 'Cupom, código de bônus ou de indicação.',
  promoLabel: (position: number) => `Código ${position}`,
  addPromo: 'Adicionar outro código',
  removePromo: (position: number) => `Remover código ${position}`,
  urlPlaceholder: 'https://',
} as const;

export const TARGETS_ERRORS = {
  required: 'Informe pelo menos o perfil, um link ou um código promocional.',
  platform: 'Escolha a plataforma do perfil.',
  handle: 'Informe o nome do perfil, com 2 a 100 caracteres.',
  url: 'Informe um link que comece com http:// ou https://.',
  promoCode: 'O código precisa ter de 2 a 64 caracteres.',
  summary: 'Corrija os campos destacados para continuar.',
} as const;

export const SEND_LABELS = {
  title: 'Revisar e enviar',
  lead: 'Mande para a plataforma e para o órgão público. Você abre o canal oficial e cola o texto pronto.',
  summaryLabel: 'Resumo da denúncia',
  category: 'O que você viu',
  profile: 'Perfil',
  links: (count: number) => (count === 1 ? '1 link' : `${count} links`),
  promoCodes: (count: number) => (count === 1 ? '1 código' : `${count} códigos`),
  editCategory: 'Editar o que você viu',
  humanCheck: 'Verificação contra robôs',
  registration: {
    verifying: 'Confirmando que você não é um robô…',
    'rate-limited': 'Muitas denúncias seguidas. Tente de novo em alguns minutos.',
    saving: 'Registrando…',
    saved: 'Registrada no Rastro',
    error: 'Não foi possível registrar.',
    retry: 'Tentar de novo',
  },
  editTargets: 'Editar perfil, link e código',
  platformEyebrow: 'Direto na plataforma',
  platformTitle: (name: string) => `Denunciar no ${name}`,
  appStoresTitle: 'Denunciar nas lojas de aplicativos',
  platformPickTitle: 'Denunciar na plataforma',
  platformPickLegend: 'Onde está a publicação?',
  platformPickHint: 'Escolha a rede para ver o passo a passo oficial.',
  governmentEyebrow: 'Órgão público',
  otherPlatform: 'Denunciar em outra rede',
  falaBrSteps: [
    'Abra o Fala.BR: a denúncia já abre no Relato e o texto vai copiado.',
    'Cole o texto (Ctrl+V) e avance.',
    'Em Tipo e Assunto, escolha o Ministério da Fazenda e guarde o protocolo.',
  ],
  falaBrOpen: 'Abrir Fala.BR',
  otherDestinations: 'Também pode ir para',
  copy: 'Copiar texto',
  copied: 'Texto copiado',
  copyError: 'Não deu para copiar. Selecione o texto abaixo.',
  showText: 'Ver o texto',
  newTab: '(abre em nova aba)',
  copyOnOpen: '(abre em nova aba e copia o texto)',
  copyOnOpenHint: 'Ao abrir, o texto já vai copiado.',
} as const;

export const REPORT_TEXT = {
  signature: 'Denúncia organizada com o Rastro da Aposta (rastrodaaposta.com.br).',
  platformGreeting: (name: string) => `Olá, equipe do ${name}.`,
  platformIntro: 'Quero denunciar publicidade de apostas encontrada na plataforma.',
  platformRequest:
    'Peço que o conteúdo seja analisado e removido, conforme as regras da plataforma e a lei brasileira.',
  governmentSubject: (category: string) => `Assunto: publicidade de apostas — ${category}`,
  governmentIntro: 'Venho registrar denúncia de publicidade de apostas.',
  governmentRequest: 'Solicito a apuração dos fatos e as providências cabíveis.',
  profile: 'Perfil',
  links: 'Links divulgados',
  promoCodes: 'Códigos promocionais',
  legalBasis: 'Regra vigente',
  emailSubject: 'Denúncia de publicidade de apostas',
} as const;
