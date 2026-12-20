export interface FormState {
  status: 'idle' | 'error' | 'saved';
  message?: string;
}

export interface LoginState extends FormState {
  ticket?: string;
}

export const INITIAL_FORM_STATE: FormState = { status: 'idle' };
export const INITIAL_LOGIN_STATE: LoginState = { status: 'idle' };
