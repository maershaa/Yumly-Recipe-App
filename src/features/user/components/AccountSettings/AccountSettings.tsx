import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '@/context';
import { toast } from 'sonner';

import { useAppDispatch } from '@/app/redux/hooks';
import { logOutUser } from '@/app/redux/auth/operations';
import { getErrorMessage } from '@/utils';

import { IoSettingsOutline } from 'react-icons/io5';
import { FaSun } from 'react-icons/fa';
import { ImBlocked } from 'react-icons/im';
import { LuLogOut } from 'react-icons/lu';

import {
  AccountSettingsSection,
  SectionHeader,
  InfoCard,
} from './AccountSettings.styled';

import { ThemeButton } from '@/components/ui';

export const AccountSettings = () => {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error('HeaderComponent must be used within ThemeProvider');

  const {
    theme,
    // toggleTheme
  } = context;

  const dispatch = useAppDispatch();

  const onLogOutClick = async () => {
    try {
      await dispatch(logOutUser()).unwrap();
      toast.success('You are successfully logged out');
    } catch (error) {
      toast.error('Failed to log out');
      console.error(getErrorMessage(error));
    }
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
          <ImBlocked className="settingIcon" aria-hidden="true" />
          <span className="settingLabel">Password </span>
          <Link
            className="resetPassword"
            to="/update-password"
            state={{ from: 'settings' }}
          >
            {'Change password'}
          </Link>
        </div>

        <div className="settingRow">
          <LuLogOut className="settingIcon logoutIcon" aria-hidden="true" />
          <span className="settingLabel">Account</span>

          <button type="button" className="logoutBtn" onClick={onLogOutClick}>
            Log out
          </button>
        </div>
      </InfoCard>
    </AccountSettingsSection>
  );
};
