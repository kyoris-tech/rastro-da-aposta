export type TrackingField = 'protocol' | 'accessCode';

export type TrackFormState =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'invalid'; field: TrackingField; message: string }
  | { kind: 'error'; message: string };

export type TrackingSessionResult = 'ok' | 'rejected' | 'unavailable' | 'offline';
