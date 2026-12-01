import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '@/supabase/supabaseClient';

import { selectUser } from '@/app/redux/auth/selectors';
import { useAppSelector } from '@/app/redux/hooks';
import { validateUpdatePasswordForm } from '@/features/auth/helpers';
import { updatePassword } from '@/features/user/api';
import { getErrorMessage } from '@/utils';
import { INITIAL_TOUCHED_STATE } from './UpdatePasswordForm.constants';

import type {
  updatePasswordFormState,
  updatePasswordFormTouched,
  updatePasswordFormErrors,
} from '@/types';
import type { SubmitEvent, ChangeEvent, FocusEvent } from 'react';

export const useUpdatePasswordForm = () => {
  const { name: userName } = useAppSelector(selectUser);

  const initialForm = {
    password: '',
    confirmPassword: '',
  };

  const [updatePasswordForm, setUpdatePasswordForm] =
    useState<updatePasswordFormState>(initialForm);

  const [isTouched, setIsTouched] = useState<updatePasswordFormTouched>(
    INITIAL_TOUCHED_STATE,
  );

  const { isFormValid, errors: formErrors } =
    validateUpdatePasswordForm(updatePasswordForm);

  const navigate = useNavigate();
  const location = useLocation();

  const isSettingsFlow = location.state?.from === 'settings'; // показывает перешел ли пользователь из настроек своего профиля

  const handleFormChange = (evt: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target;
    setUpdatePasswordForm((prevValue) => ({ ...prevValue, [name]: value }));
  };

  const {
    password: passwordError,
    confirmPassword: confirmPasswordError,
  }: updatePasswordFormErrors = formErrors;

  const {
    password: isPasswordTouched,
    confirmPassword: isConfirmPasswordTouched,
  } = isTouched;

  const showPasswordError = passwordError && isPasswordTouched;
  const showConfirmPasswordError =
    confirmPasswordError && isConfirmPasswordTouched;

  const handleChangePassword = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (!isFormValid) return;

    try {
      await updatePassword(updatePasswordForm.password);

      if (isSettingsFlow) {
        toast.success('Password successfully updated!');
        navigate(`/${userName}`); //Если пользователь перешел из настроек своего профиля то возвращаем пользователя в его профиль
      } else {
        toast.info(
          'Password successfully updated! Please log in with your new password.',
        );
        navigate('/auth/login'); //Если пользователь перешел из письма для сброса пароля с почты то отправляем пользователя на страницу входа
      }
    } catch (error) {
      const message = getErrorMessage(error);
      console.error('Failed to update password:', message);
      toast.error(message || 'Failed to update password. Please try again.');
    }
  };

  const handleInputBlur = (evt: FocusEvent<HTMLInputElement>) => {
    const { name } = evt.target;
    setIsTouched((prev) => ({ ...prev, [name]: true }));
  };

  return {
    updatePasswordForm,
    handleFormChange,
    showPasswordError,
    passwordError,
    showConfirmPasswordError,
    confirmPasswordError,
    isFormValid,
    handleChangePassword,
    handleInputBlur,
  };
};
