import { Form, RedirectComponent, FieldErrorMessage } from '@/components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { sendPasswordResetEmail } from '@/features/user/api';
import { getErrorMessage } from '@/utils';

import type { ChangeEvent, SubmitEvent } from 'react';

import { toast } from 'sonner';

const ResetPasswordPage = () => {
  const [userEmail, setUserEmail] = useState<string>('');
  const [isEmailTouched, setIsEmailTouched] = useState<boolean>(false);
  const navigate = useNavigate();

  const validateUserEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const emailValid = validateUserEmail(userEmail);

  const emailError = !emailValid
    ? 'Enter your email in the format name@google.com'
    : '';

  const showEmailError = emailError && isEmailTouched;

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
      await sendPasswordResetEmail(userEmail.trim());
      toast.success(
        'If an account exists for this email, we have already sent a password reset email.',
      );

      setUserEmail('');
      // navigate('/'); //! перенаправить а для этого сделать еще одну страницу с текстом что типа письмо на почте вместо toast. у нас есть похожая страничка уже VerifyEmail но там же другой маршрут. может сделать страницу переиспользуемой но тогда какой маршрут чтобы подходило под все.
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
