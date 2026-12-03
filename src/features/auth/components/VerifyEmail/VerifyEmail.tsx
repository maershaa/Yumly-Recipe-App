import { AuthMessage } from '@/features/auth/components';

const VerifyEmail = () => {
  return (
    <AuthMessage
      description={'We`ve sent a confirmation email.'}
      additionalText={
        'Open your inbox and click the verification link before signing in.'
      }
      to={'/auth/login'}
      linkText={'Move to Sign In'}
    ></AuthMessage>
  );
};

export { VerifyEmail };
