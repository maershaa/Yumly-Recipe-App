import {
  FaUtensils,
  FaSun,
  FaLeaf,
  FaSeedling,
  FaMoon,
  FaBirthdayCake,
  FaConciergeBell,
} from 'react-icons/fa';
import { PiLightning, PiGauge, PiFireSimple } from 'react-icons/pi';
import type { JSX } from 'react';
import type { MainTagsValue } from '@/types';

interface mainTag {
  value: MainTagsValue;
  icon: JSX.Element;
}

type mainTags = mainTag[];

export const mainTags: mainTags = [
  { value: 'italian', icon: <FaUtensils aria-hidden="true" /> },
  { value: 'breakfast', icon: <FaSun aria-hidden="true" /> },
  { value: 'lunch', icon: <FaConciergeBell aria-hidden="true" /> },
  { value: 'dinner', icon: <FaMoon aria-hidden="true" /> },

  { value: 'easy', icon: <PiLightning aria-hidden="true" /> },
  { value: 'medium', icon: <PiGauge aria-hidden="true" /> },
  { value: 'hard', icon: <PiFireSimple aria-hidden="true" /> },

  { value: 'healthy', icon: <FaLeaf aria-hidden="true" /> },
  { value: 'vegetarian', icon: <FaSeedling aria-hidden="true" /> },
  { value: 'dessert', icon: <FaBirthdayCake aria-hidden="true" /> },
];
