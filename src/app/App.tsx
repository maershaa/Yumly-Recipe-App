import { Layout } from '@/components/layout/Layout/Layout';
import { Route, Routes } from 'react-router-dom';
import { lazy, useEffect } from 'react';
import { PrivateRoute, PublicRoute } from '@/components';

import { useAppDispatch } from '@/app/redux/hooks';

import { refreshUser } from '@/app/redux/auth/operations';

const HomePage = lazy(() => import('@/pages/HomePage'));
const RegisterPage = lazy(() => import('@/pages/RegisterPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const VerifyEmailPage = lazy(() => import('@/pages/VerifyEmailPage'));
const PasswordResetSentPage = lazy(
  () => import('@/pages/PasswordResetSentPage'),
);
const ResetPasswordPage = lazy(() => import('@/pages/ResetPasswordPage'));
const UpdatePasswordPage = lazy(() => import('@/pages/UpdatePasswordPage'));

const RecipesPage = lazy(() => import('@/pages/RecipesPage'));
const RecipeDetailsPage = lazy(() => import('@/pages/RecipeDetailsPage'));

const MyRecipesPage = lazy(() => import('@/pages/MyRecipesPage'));
const MyFavoritesRecipesPage = lazy(
  () => import('@/pages/MyFavoritesRecipesPage'),
);

const CreateRecipePage = lazy(() => import('@/pages/CreateRecipePage'));
const EditRecipePage = lazy(() => import('@/pages/EditRecipePage'));

const UserProfilePage = lazy(() => import('@/pages/UserProfilePage'));

const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />

          <Route path="update-password" element={<UpdatePasswordPage />} />
          <Route
            path="reset-password-sent"
            element={<PasswordResetSentPage />}
          />

          {/* Private Routes Group */}
          <Route path=":userName" element={<PrivateRoute />}>
            <Route index element={<UserProfilePage />} />
          </Route>

          {/* Public recipes */}
          <Route path="recipes">
            <Route index element={<RecipesPage />} />
            <Route path=":recipeId" element={<RecipeDetailsPage />} />
          </Route>

          {/* Auth */}
          <Route path="auth" element={<PublicRoute />}>
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="verify-email" element={<VerifyEmailPage />} />
            <Route path="reset-password" element={<ResetPasswordPage />} />
          </Route>

          {/* Private Routes Group */}
          <Route path="my-recipes" element={<PrivateRoute />}>
            <Route index element={<MyRecipesPage />} />
            <Route path="favorites" element={<MyFavoritesRecipesPage />} />
            <Route path="new" element={<CreateRecipePage />} />
            <Route path=":recipeId/edit" element={<EditRecipePage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
