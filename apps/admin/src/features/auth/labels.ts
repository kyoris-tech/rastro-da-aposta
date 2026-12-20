import type { AdminRole } from '@rastro/contracts';

export const ROLE_LABELS: Record<AdminRole, string> = {
  ADMIN: 'Administrador',
  ANALYST: 'Analista',
  AUDITOR: 'Auditor',
};

export const LOGIN_LABELS = {
  title: 'Entrar no painel',
  lead: 'Acesso restrito à equipe do Rastro.',
  username: 'Usuário',
  password: 'Senha',
  code: 'Código do autenticador',
  codeHint: '6 números do app autenticador.',
  submit: 'Entrar',
  submitting: 'Entrando…',
  invalid: 'Usuário, senha ou código inválidos.',
  throttled: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.',
  unavailable: 'Não foi possível entrar agora. Tente de novo em instantes.',
  activated: 'Acesso ativado. Entre com sua senha e o código do autenticador.',
  expired: 'Sua sessão terminou. Entre de novo.',
  help: 'Esqueceu a senha ou perdeu o celular? Peça a um administrador para refazer seu acesso.',
  changeTitle: 'Crie uma nova senha',
  changeLead: 'Um administrador pediu que você troque a senha antes de continuar.',
  newPassword: 'Nova senha',
  newPasswordHint: 'Pelo menos 12 caracteres, diferente da atual.',
  confirm: 'Repita a nova senha',
  mismatch: 'As senhas não são iguais.',
  saveAndEnter: 'Salvar e entrar',
  saving: 'Salvando…',
  ticketExpired: 'O prazo para criar a nova senha acabou. Entre de novo.',
} as const;

export const ACTIVATION_LABELS = {
  title: 'Ativar seu acesso',
  lead: (name: string) => `Olá, ${name}. Crie sua senha e conecte o app autenticador.`,
  username: 'Seu usuário',
  stepOne:
    '1. Escaneie o QR code no app autenticador (Google Authenticator, Microsoft Authenticator, 1Password, Bitwarden…).',
  manual: 'Não consegue escanear? Digite esta chave:',
  openApp: 'Abrir no app autenticador',
  stepOneMobile: '1. Toque no botão para adicionar ao app autenticador, ou digite a chave abaixo.',
  qrAlt: 'QR code para configurar o autenticador',
  stepTwo: '2. Crie uma senha e confirme com o código que aparece no app.',
  password: 'Nova senha',
  passwordHint: 'Pelo menos 12 caracteres. Uma frase longa é ótima.',
  confirm: 'Repita a senha',
  mismatch: 'As senhas não são iguais.',
  code: 'Código do autenticador',
  submit: 'Ativar acesso',
  submitting: 'Ativando…',
  invalidLink:
    'Este link de ativação é inválido, já foi usado ou expirou. Peça um novo a um administrador.',
  throttled: 'Muitas tentativas. Aguarde alguns minutos.',
  unavailable: 'Não foi possível ativar agora. Tente de novo em instantes.',
  loadFailed:
    'Não foi possível carregar a ativação agora. Tente de novo em instantes; o link continua valendo.',
} as const;
