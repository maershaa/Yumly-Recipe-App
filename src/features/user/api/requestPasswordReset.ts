import { supabase } from '@/supabase/supabaseClient';
import { getErrorMessage } from '@/utils';

const requestPasswordReset = async (email: string) => {
  /**
   * Шаг 1: Отправляем пользователю письмо для получения токена сброса пароля.
   * Письмо содержит ссылку, которая возвращает пользователя обратно в приложение.
   */
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo:
      'https://maershaa.github.io/Yumly-Recipe-App/auth/update-password',
  });

  if (error) {
    throw new Error(getErrorMessage(error));
  }
};

export { requestPasswordReset };
