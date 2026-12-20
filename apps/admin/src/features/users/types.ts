export interface UserActionState {
  status: 'idle' | 'error' | 'invited' | 'saved';
  message?: string;
  activationUrl?: string;
  expiresAt?: string;
  username?: string;
}

export const INITIAL_USER_ACTION_STATE: UserActionState = { status: 'idle' };
