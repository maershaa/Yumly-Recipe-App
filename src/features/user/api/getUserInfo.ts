import { supabase } from '@/supabase/supabaseClient';
import { getErrorMessage } from '@/utils';

const getUserInfo = async (id: string) => {
  const {
    data: likes,
    count: totalUserRecipes,
    error,
  } = await supabase
    .from('recipes')
    .select(`likes`, { count: 'exact' })
    .eq('user_id', id);

  if (error) throw new Error(getErrorMessage(error));

  // const { count, error } = await supabase
  //   .from('characters')
  //   .select('*', { count: 'exact', head: true });

  const { count: favoriteRecipesQty, error: favoriteRecipesError } =
    await supabase
      .from('favorites')
      .select(`*`, { count: 'exact' }) //!возможно стоит добавить head: true
      .eq('user_id', id);

  if (favoriteRecipesError)
    throw new Error(getErrorMessage(favoriteRecipesError));

  return { likes, totalUserRecipes, favoriteRecipesQty };
};

export { getUserInfo };
