import { ImgWrapper, ToggleFavoriteBtn } from './ImageSection.styled';
import { noImgPlaceholder } from '@/assets/images';
import { toast } from 'sonner';

import { AiOutlineClockCircle } from 'react-icons/ai';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import { BsPerson } from 'react-icons/bs';

import {
  addRecipeToFavorites,
  removeRecipeFromFavorites,
} from '@/features/favorites/api';
import { selectUser } from '@/app/redux/auth/selectors';
import { useState } from 'react';
import { useAppSelector } from '@/app/redux/hooks';
import type { Recipe } from '@/types';
import type { Dispatch, SetStateAction } from 'react';
import { getErrorMessage } from '@/utils';

type RecipeImageSectionInfo = Pick<
  Recipe,
  'id' | 'recipe_name' | 'servings' | 'image_url' | 'likes' | 'favorites'
>;

type ImageSectionProps = RecipeImageSectionInfo & {
  cooking_time: string;
  setRecipe: Dispatch<SetStateAction<Recipe | null>>;
};

const ImageSection = ({
  id,
  recipe_name,
  servings,
  cooking_time,
  image_url,
  favorites = [],
  likes = 0,
  setRecipe,
}: ImageSectionProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const { id: currentUserId } = useAppSelector(selectUser);

  const recipeImage = image_url ? image_url : noImgPlaceholder;

  const isFavorite = favorites.some((fav) => fav.user_id === currentUserId);

  const handleToggleFavorite = async () => {
    if (isLoading) return;

    if (!currentUserId) {
      toast.info('Please log in previously');
      return;
    }

    setIsLoading(true);

    try {
      if (!isFavorite) {
        await addRecipeToFavorites(id, currentUserId);
        setRecipe((prev) => {
          if (!prev) return prev;

          return {
            ...prev,
            favorites: [...(prev.favorites ?? []), { user_id: currentUserId }],
            likes: (prev.likes ?? 0) + 1,
          };
        });
      } else {
        await removeRecipeFromFavorites(id, currentUserId);

        setRecipe((prev) => {
          if (!prev) return prev;

          return {
            ...prev,
            favorites: (prev.favorites ?? []).filter(
              (el) => el.user_id !== currentUserId,
            ),
            likes: (prev.likes ?? 0) - 1,
          };
        });
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImgWrapper>
      <img src={recipeImage} alt={recipe_name ?? ''} loading="lazy" />
      <ToggleFavoriteBtn onClick={handleToggleFavorite} disabled={isLoading}>
        {isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
      </ToggleFavoriteBtn>
      <div className="badgesWrapper">
        <span className="badge">
          <AiOutlineClockCircle aria-hidden="true" />
          {cooking_time}
        </span>

        <span className="badge">
          <BsPerson aria-hidden="true" />
          {servings} servings
        </span>

        <span className="badge">
          <MdFavoriteBorder aria-hidden="true" />
          {likes} likes
        </span>
      </div>
    </ImgWrapper>
  );
};

export { ImageSection };
