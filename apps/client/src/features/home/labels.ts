import type { HomeCategory } from './types';

export const HERO_LABELS = {
  title: 'Toda aposta deixa um rastro.',
  titleAccent: 'Ajude a seguir.',
  lead: 'Viu alguém divulgando bet, cassino online ou jogo do tigrinho, um link com cupom ou um site suspeito? Em poucos minutos você monta uma denúncia completa, com perfil, link e código promocional, pronta para o Fala.BR e os canais certos.',
  primaryCta: 'Fazer uma denúncia',
  secondaryCta: 'Acompanhar pelo protocolo',
  rule: 'Desde 25/09/2026, a MP 1.394/2026 proíbe a oferta e a publicidade de apostas de quota fixa no Brasil, das apostas esportivas aos jogos online como cassinos e o tigrinho.',
} as const;

export const TRAIL_EXAMPLE_LABELS = {
  eyebrow: 'Exemplo de rastro',
  description:
    'Exemplo de rastro: um Story leva a um link encurtado, que passa por um site de afiliado com parâmetro ref e termina numa casa de apostas.',
  code: 'EXEMPLO50',
  evidence: '3 prints · hashes registrados',
  codeLabel: 'Código',
  readyBadge: 'Pronto para o Fala.BR',
} as const;

export const HOW_IT_WORKS_LABELS = {
  title: 'Como funciona',
  lead: 'Você não precisa saber qual órgão procurar nem como escrever uma denúncia formal. A gente organiza e você só confere.',
  steps: [
    {
      title: 'Conte o que viu',
      text: 'Escolha a categoria e informe o perfil, o link ou o código promocional divulgado.',
    },
    {
      title: 'Anexe os prints',
      text: 'Até 8 imagens. Elas ficam privadas e recebem um código de integridade.',
    },
    {
      title: 'Revise com ajuda da IA',
      text: 'A IA organiza o texto e aponta o que falta. Nada sai sem a sua confirmação.',
    },
    {
      title: 'Envie e acompanhe',
      text: 'Siga o passo a passo do Fala.BR e volte pelo protocolo para registrar o andamento.',
    },
  ],
} as const;

export const CATEGORIES_LABELS = {
  title: 'O que você pode denunciar',
  lead: 'Cada categoria leva aos canais certos, com o texto já adaptado para cada um.',
  items: [
    {
      slug: 'divulgacao-perfil',
      name: 'Divulgação por perfil',
      description: 'Influenciador ou página com link, cupom ou bônus',
      icon: 'person',
      tone: 'primary',
    },
    {
      slug: 'site-aplicativo',
      name: 'Site ou aplicativo',
      description: 'Bet, cassino online, site espelho ou app',
      icon: 'globe',
      tone: 'sky',
    },
    {
      slug: 'grupo-canal',
      name: 'Grupo ou canal',
      description: 'Telegram, WhatsApp ou Discord',
      icon: 'chat',
      tone: 'violet',
    },
    {
      slug: 'prejuizo-apostador',
      name: 'Prejuízo ao apostador',
      description: 'Saque negado, saldo retido, bônus enganoso',
      icon: 'wallet',
      tone: 'signal',
    },
    {
      slug: 'golpe-dinheiro',
      name: 'Golpe com dinheiro',
      description: 'Pix para falsa casa de apostas ou promessa de renda',
      icon: 'alert',
      tone: 'rose',
    },
    {
      slug: 'conteudo-menores',
      name: 'Conteúdo para menores',
      description: 'Linguagem infantil, jogos ou público jovem',
      icon: 'shield',
      tone: 'amber',
    },
  ] satisfies HomeCategory[],
} as const;

export const PRIVACY_LABELS = {
  title: 'Seus dados ficam com você',
  lead: 'Denunciar não deveria expor quem denuncia. Por isso o Rastro foi feito para guardar o mínimo possível.',
  items: [
    { title: 'Sem cadastro', text: 'Você acompanha pelo protocolo e por um código só seu.' },
    { title: 'Prints privados', text: 'Guardados com criptografia e sem a localização da foto.' },
    { title: 'Nada é publicado', text: 'Não expomos denúncias nem fazemos lista de acusados.' },
    {
      title: 'A IA não acusa',
      text: 'Ela descreve o que você viu. Quem decide são os órgãos competentes.',
    },
  ],
} as const;

export const TRACK_SECTION_LABELS = {
  title: 'Já fez uma denúncia?',
  lead: 'Registre o protocolo do Fala.BR, veja os prazos e atualize o andamento de cada envio.',
} as const;

export const JOURNAL_LABELS = {
  eyebrow: 'Em breve',
  title: 'Jornal do Rastro',
  lead: 'Reportagens e levantamentos sobre para onde levam os links de apostas que circulam nas redes.',
  badge: 'Lançamento depois do piloto',
} as const;
