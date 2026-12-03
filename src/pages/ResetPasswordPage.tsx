import { Form, RedirectComponent, FieldErrorMessage } from '@/components';
import { useState } from 'react';

import { sendPasswordResetEmail } from '@/features/user/api';
import { getErrorMessage } from '@/utils';

import type { ChangeEvent, SubmitEvent } from 'react';

import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const ResetPasswordPage = () => {
  const [userEmail, setUserEmail] = useState<string>('');
  const [isEmailTouched, setIsEmailTouched] = useState<boolean>(false);

  const validateUserEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const emailValid = validateUserEmail(userEmail);

  const emailError = !emailValid
    ? 'Enter your email in the format name@google.com'
    : '';

  const showEmailError = emailError && isEmailTouched;

  const navigate = useNavigate();

  const handleFormChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setUserEmail(evt.target.value);
  };

  const handleInputBlur = () => {
    setIsEmailTouched(true);
  };

  const handleResetPassword = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (!emailValid) return;

    try {
      // await sendPasswordResetEmail(userEmail.trim());
      setUserEmail('');
      navigate('/reset-password-sent');
    } catch (error) {
      const message = getErrorMessage(error);
      console.error('Something went wrong:', message);
      toast.error(
        'Something went wrong. Try reset your password again later. ',
      );
    }
  };

  return (
    <Form title={'Forgot your password?'} handleSubmit={handleResetPassword}>
      <label>
        Email
        <input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          onChange={handleFormChange}
          onBlur={handleInputBlur}
          value={userEmail}
          required
          className={showEmailError ? 'invalid' : ''}
          autoComplete="email"
        />
      </label>
      {showEmailError && <FieldErrorMessage errorMessage={emailError} />}

      <button type="submit" disabled={!emailValid}>
        Reset Password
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

export default ResetPasswordPage;
