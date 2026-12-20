import 'server-only';
import QRCode from 'qrcode';
import { AdminActivationInfo, AdminActivationToken } from '@rastro/contracts';
import { backendFetch } from '@/lib/http/backend-client';
import { HTTP_STATUS } from './constants';
import { requestClientIp } from './session.server';

export interface ActivationDetails extends AdminActivationInfo {
  token: string;
  qrSvg: string;
}

export type ActivationLookup =
  { kind: 'ready'; activation: ActivationDetails } | { kind: 'invalid' } | { kind: 'unavailable' };

export async function loadActivation(rawToken: unknown): Promise<ActivationLookup> {
  const token = AdminActivationToken.safeParse(rawToken);
  if (!token.success) {
    return { kind: 'invalid' };
  }
  let response: Response;
  try {
    response = await backendFetch(`/v1/admin/auth/activation/${token.data}`, {
      clientIp: await requestClientIp(),
    });
  } catch {
    return { kind: 'unavailable' };
  }
  if (response.status === HTTP_STATUS.notFound || response.status === HTTP_STATUS.badRequest) {
    return { kind: 'invalid' };
  }
  const info = response.ok ? AdminActivationInfo.safeParse(await response.json()) : null;
  if (!info?.success) {
    return { kind: 'unavailable' };
  }
  const qrSvg = await QRCode.toString(info.data.otpauthUri, {
    type: 'svg',
    margin: 1,
    errorCorrectionLevel: 'M',
  });
  return { kind: 'ready', activation: { ...info.data, token: token.data, qrSvg } };
}
