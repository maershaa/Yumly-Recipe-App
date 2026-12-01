import { Form, RedirectComponent, FieldErrorMessage } from '@/components';
import { useUpdatePasswordForm } from './useUpdatePasswordForm';

const UpdatePasswordForm = () => {
  const {
    updatePasswordForm,
    handleFormChange,
    showPasswordError,
    passwordError,
    showConfirmPasswordError,
    confirmPasswordError,
    isFormValid,
    handleChangePassword,
    handleInputBlur,
  } = useUpdatePasswordForm();

  return (
    <Form title={'Set a new password'} handleSubmit={handleChangePassword}>
      <p>Create a new, strong password that you don’t use for other websites</p>

      <label>
        Password
        <input
          type="password"
          name="password"
          onChange={handleFormChange}
          onBlur={handleInputBlur}
          value={updatePasswordForm.password}
          required
          minLength={6}
          className={showPasswordError ? 'invalid' : ''}
          autoComplete="new-password"
        />
      </label>
      {showPasswordError && <FieldErrorMessage errorMessage={passwordError} />}

      <label>
        Confirm password
        <input
          type="password"
          name="confirmPassword"
          onChange={handleFormChange}
          onBlur={handleInputBlur}
          value={updatePasswordForm.confirmPassword}
          required
          minLength={6}
          className={showConfirmPasswordError ? 'invalid' : ''}
          autoComplete="new-password"
        />
      </label>
      {showConfirmPasswordError && (
        <FieldErrorMessage errorMessage={confirmPasswordError} />
      )}

      <button type="submit" disabled={!isFormValid}>
        Update password{' '}
      </button>

      <RedirectComponent
        spanText={'New to Yumly?'}
        linkText={'Create an account'}
        to={'/auth/register'}
      ></RedirectComponent>

      <RedirectComponent
        spanText={'Remember password?'}
        linkText={'Sign in'}
        to={'/auth/login'}
      ></RedirectComponent>
    </Form>
  );
};

export { UpdatePasswordForm };
