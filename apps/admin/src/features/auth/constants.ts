export const LOGIN_PATH = '/entrar';
export const ACTIVATION_PATH = '/ativar';
export const PUBLIC_PATHS = [LOGIN_PATH, ACTIVATION_PATH] as const;

export const SESSION_COOKIE =
  process.env.NODE_ENV === 'production' ? '__Host-rastro-admin' : 'rastro-admin-session';

export const HTTP_STATUS = {
  noContent: 204,
  badRequest: 400,
  unauthorized: 401,
  forbidden: 403,
  notFound: 404,
  conflict: 409,
  tooManyRequests: 429,
} as const;
