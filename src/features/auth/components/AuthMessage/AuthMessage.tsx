import { SlEnvelopeOpen } from 'react-icons/sl';
import { AuthMessageWrapper } from './AuthMessage.styled';
import { RedirectComponent } from '@/components';

interface AuthMessageProps {
  description: string;
  additionalText?: string;
  to: string;
  linkText: string;
}

export const AuthMessage = ({
  description,
  additionalText,
  to,
  linkText,
}: AuthMessageProps) => {
  return (
    <AuthMessageWrapper>
      <div className="icon-wrapper">
        <SlEnvelopeOpen size={36} aria-hidden="true" />
      </div>

      <h1>Check your email</h1>

      <h2>{description}</h2>

      {additionalText && <p>{additionalText}</p>}

      <p className="spam-message">
        If you don't see the email, check your <span>Spam</span> folder or try
        again later.
      </p>

      <RedirectComponent to={to} linkText={linkText} />
    </AuthMessageWrapper>
  );
};
