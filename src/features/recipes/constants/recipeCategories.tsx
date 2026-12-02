import {
  FaSun,
  FaLeaf,
  FaSeedling,
  FaMoon,
  FaBirthdayCake,
  FaConciergeBell,
} from 'react-icons/fa';
import type { JSX } from 'react';
import { RecipeCategoryValue } from '@/types';

type recipeCategoriesLabel =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Healthy'
  | 'Vegan'
  | 'Dessert';

interface recipeCategory {
  value: RecipeCategoryValue;
  label: recipeCategoriesLabel;
  icon: JSX.Element;
}

type recipeCategories = recipeCategory[];

export const recipeCategories: recipeCategories = [
  {
    value: 'breakfast',
    label: 'Breakfast',
    icon: <FaSun aria-hidden="true" />,
  },
  {
    value: 'lunch',
    label: 'Lunch',
    icon: <FaConciergeBell aria-hidden="true" />,
  },
  {
    value: 'dinner',
    label: 'Dinner',
    icon: <FaMoon aria-hidden="true" />,
  },
  {
    value: 'healthy',
    label: 'Healthy',
    icon: <FaLeaf aria-hidden="true" />,
  },
  {
    value: 'vegan',
    label: 'Vegan',
    icon: <FaSeedling aria-hidden="true" />,
  },
  {
    value: 'dessert',
    label: 'Dessert',
    icon: <FaBirthdayCake aria-hidden="true" />,
  },
];
