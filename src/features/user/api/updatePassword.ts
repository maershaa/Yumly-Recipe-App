import { supabase } from '@/supabase/supabaseClient';
import { getErrorMessage } from '@/utils';

/**
 *   Обновляем пароль пользователя
 */

const updatePassword = async (newPassword: string): Promise<void> => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  //В data будет JSON-объект, содержащий информацию о пользователе (user)

  if (error) throw new Error(getErrorMessage(error));
};

export { updatePassword };
