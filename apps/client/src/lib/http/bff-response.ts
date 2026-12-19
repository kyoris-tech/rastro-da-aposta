import { NextResponse } from 'next/server';

export const BFF_ERRORS = {
  invalidInput: 'invalid_input',
  unavailable: 'unavailable',
} as const;

const HTTP_BAD_REQUEST = 400;
const HTTP_BAD_GATEWAY = 502;

export function invalidInput(): NextResponse {
  return NextResponse.json({ error: BFF_ERRORS.invalidInput }, { status: HTTP_BAD_REQUEST });
}

export function backendUnavailable(): NextResponse {
  return NextResponse.json({ error: BFF_ERRORS.unavailable }, { status: HTTP_BAD_GATEWAY });
}
