import { supabase } from '@/supabase/supabaseClient';
import { getErrorMessage } from '@/utils';

/**
 * Отправляем пользователю письмо для получения токена сброса пароля.
 * Письмо содержит ссылку, которая возвращает пользователя обратно в приложение.
 */

const sendPasswordResetEmail = async (email: string): Promise<void> => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: 'https://maershaa.github.io/Yumly-Recipe-App/update-password',
  });

  if (error) throw new Error(getErrorMessage(error));
};

export { sendPasswordResetEmail };
