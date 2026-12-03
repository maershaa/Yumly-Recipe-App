import { AuthMessage } from '@/features/auth/components';

const PasswordResetEmailSent = () => {
  return (
    <AuthMessage
      description="If an account exists for this email, we have already sent a password reset email."
      additionalText="Open your inbox and follow the instructions to reset your password."
      to="/auth/login"
      linkText="Back to Sign In"
    ></AuthMessage>
  );
};

export { PasswordResetEmailSent };
