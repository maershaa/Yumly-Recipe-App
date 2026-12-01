import { useContext } from 'react';
import { ThemeContext } from '@/context';

import { IoSettingsOutline } from 'react-icons/io5';
import { FaSun } from 'react-icons/fa';
import { ImBlocked } from 'react-icons/im';
import {
  AccountSettingsSection,
  SectionHeader,
  InfoCard,
} from './AccountSettings.styled';
import { ThemeButton } from '@/components/ui';
// import { getErrorMessage } from '@/utils';

// import { requestPasswordReset } from '@/features/user/api';
import { useAppSelector } from '@/app/redux/hooks';
import { selectUser } from '@/app/redux/auth/selectors';

import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const AccountSettings = () => {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error('HeaderComponent must be used within ThemeProvider');
  const { theme, toggleTheme } = context;
  const { email: userEmail } = useAppSelector(selectUser);

  const navigate = useNavigate();

  const handleResetPassword = async () => {
    navigate('/update-password'); //!проблема в том что это маршут открытый только для тех кто не залогинен. то есть надо сделать разлогинивание и потом перейти сюда

    //? Зачем отправлять пользователю письмо если можно переопределить пароль.
    // try {
    //   await requestPasswordReset(userEmail);
    //   toast.success(
    //     'If an account exists for this email, we have already sent a password reset email.',
    //   );
    //   // navigate('/');
    // } catch (error) {
    //   const message = getErrorMessage(error);
    //   console.error('Something went wrong:', message);
    //   toast.error(
    //     'Something went wrong. Try reset your password again later. ',
    //   );
    // }
  };
  return (
    <AccountSettingsSection>
      <SectionHeader>
        <IoSettingsOutline className="sectionIcon" aria-hidden="true" />
        <h2 className="sectionTitle">Account Settings</h2>
      </SectionHeader>

      <InfoCard>
        <div className="settingRow">
          <FaSun className="settingIcon" aria-hidden="true" />
          <span className="settingLabel">Site theme </span>{' '}
          <div className="settingControl">
            <span className="settingValue">{theme}</span>
            <ThemeButton />
          </div>
        </div>

        <div className="settingRow">
          <ImBlocked className="settingIcon resetPassword" aria-hidden="true" />
          <span className="settingLabel">Password </span>{' '}
          <button
            type="button"
            className="actionButton"
            onClick={handleResetPassword}
          >
            Reset password
          </button>
        </div>
      </InfoCard>
    </AccountSettingsSection>
  );
};
