export interface updatePasswordFormState {
  password: string;
  confirmPassword: string;
}
export type updatePasswordFormTouched = Record<
  'password' | 'confirmPassword',
  boolean
>;
export interface updatePasswordFormErrors {
  password: string;
  confirmPassword: string;
}
