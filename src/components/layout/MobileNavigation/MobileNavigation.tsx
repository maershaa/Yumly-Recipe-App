import { useEffect, useState } from 'react';

import {
  Logo,
  ThemeButton,
  NavList,
  AuthLinks,
  UserProfile,
} from '@/components';
import {
  ResponsiveNavigationWrapper,
  BurgerMenu,
  MobileMenu,
} from './MobileNavigation.styled';

import { RxHamburgerMenu } from 'react-icons/rx';
import { IoMdClose } from 'react-icons/io';
import { useLocation } from 'react-router-dom';

interface MobileNavigationProps {
  name: string;
  isLoggedIn: boolean;
  onLogOutClick: () => void;
}

const MobileNavigation = ({
  name,
  isLoggedIn,
  onLogOutClick,
}: MobileNavigationProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false); //Нужно чтобы при изменение URL автоматическо закрывалось меню навигации
  }, [location]);

  const handleBurgerMenuClick = () => {
    setMenuOpen(true);
  };

  const handleCloseBurgerMenu = () => {
    setMenuOpen(false);
  };

  return (
    <ResponsiveNavigationWrapper $menuOpen={menuOpen}>
      {!menuOpen ? (
        <BurgerMenu>
          <Logo />
          <button
            className="burgerBtn"
            onClick={handleBurgerMenuClick}
            aria-label="Open navigation"
          >
            <RxHamburgerMenu aria-hidden="true" />
          </button>
        </BurgerMenu>
      ) : (
        <MobileMenu>
          <button
            className="closeBtn"
            onClick={handleCloseBurgerMenu}
            aria-label="Close navigation"
          >
            <IoMdClose aria-hidden="true" />
          </button>

          <Logo />

          <section className="navigation">
            <NavList isLoggedIn={isLoggedIn} onClick={handleCloseBurgerMenu} />
          </section>

          <section className="themeSection">
            <ThemeButton />
          </section>

          <section className="userSection">
            {!isLoggedIn ? (
              <AuthLinks onLinkClick={handleCloseBurgerMenu} />
            ) : (
              <UserProfile name={name} onClick={onLogOutClick} />
            )}
          </section>
        </MobileMenu>
      )}
    </ResponsiveNavigationWrapper>
  );
};

export { MobileNavigation };
