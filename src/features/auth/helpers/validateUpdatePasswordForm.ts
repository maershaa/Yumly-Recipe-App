import type {
  updatePasswordFormState,
  updatePasswordFormErrors,
} from '@/types';

interface ValidationErrorsType {
  isFormValid: boolean;
  errors: updatePasswordFormErrors;
}

const validatePassword = (password: string) => password.length >= 6;

const validateConfirmPassword = (password: string, confirmPassword: string) =>
  password === confirmPassword;

export const validateUpdatePasswordForm = (
  form: updatePasswordFormState,
): ValidationErrorsType => {
  const passwordValid = validatePassword(form.password);
  const confirmPasswordValid = validateConfirmPassword(
    form.password,
    form.confirmPassword,
  );

  const isFormValid = passwordValid && confirmPasswordValid;

  return {
    isFormValid,
    errors: {
      password: !passwordValid
        ? 'Password must be at least 6 characters long.'
        : '',
      confirmPassword: !confirmPasswordValid ? 'Passwords are different' : '',
    },
  };
};
