import {
  BurgerMenuFirstLine,
  BurgerMenuLine,
  BurgerMenuLastLine,
  BurgerMenuButton,
} from './styles';

const BurgerMenu = ({ onClick, isMenuOpen, controls }) => (
  <BurgerMenuButton
    type="button"
    onClick={onClick}
    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
    aria-expanded={isMenuOpen}
    aria-controls={controls}
  >
    <BurgerMenuFirstLine isMenuOpen={isMenuOpen} />
    <BurgerMenuLine isMenuOpen={isMenuOpen} />
    <BurgerMenuLastLine isMenuOpen={isMenuOpen} />
  </BurgerMenuButton>
);

export default BurgerMenu;
