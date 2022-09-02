import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import AuthService from '../../services/auth';
import ChoicesContainer from './ChoicesContainer';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

import chevronDownBlue from '../../assets/images/down-chevron-blue.svg';

const WIDE_MENU_ROLES = ['candidate', 'company'];
const WIDE_MENU_WIDTH = 'w-110';

export default function NavMenu() {

  const [ isOpen, setIsOpen ] = useState(false);
  const profile = AuthService.getProfile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [ firstRender, setFirstRender ] = useState(true);

  function handleClick() {
    setIsOpen(isOpen => !isOpen);
    if ( firstRender ) {
      setFirstRender(false);
    }
  }

  let chevronStyles = 'h-4 w-4 ml-2 mr-4 ';
  if ( isOpen ) {
    chevronStyles += 'animate-spin';
  } else if ( !firstRender && !isOpen ) {
    chevronStyles += 'animate-spin-reverse';
  }

  const borderStyles = menuOpen ? 'rounded-t-2xl' : 'rounded-2xl'
  const buttonStyles = 'absolute right-0 border-royalBlue border-solid border-2 rounded-b-2xl rounded-l-2xl shadow-resultCardShadow bg-white z-20' + borderStyles;
  return (
    <div className='relative'>
      <button
        className={buttonStyles}
        onClick={handleClick}
      >
      <span className='text-xs text-royalBlue ml-7'>{ profile.firstname || 'Firstname' /* Remove conditional when backend returns firstname in JWT */ }</span>
      <img
        src={chevronDownBlue}
        alt='chevron'
        className={chevronStyles}
      />
      </button>
      <Menu
        key={menuOpen}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen} />
    </div>
  )
}

function Menu({ menuOpen, handleOptionClick, setMenuOpen }) {
  const userRole =  AuthService.getUserRole();
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  /* Close dropdown on any outside clicks */
  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, setMenuOpen);
  }, [menuOpen]);

  if ( !menuOpen ) {
    return null;
  }

  const menuWidth = WIDE_MENU_ROLES.includes(userRole) ? WIDE_MENU_WIDTH : 'w-90';
  const menuStyles = 'absolute right-0 border-royalBlue border-solid border-2 rounded-b-2xl rounded-l-2xl shadow-resultCardShadow bg-white z-20 ' + menuWidth;
  return (
    <div
      className={menuStyles}
      ref={menuRef}
    >
      <ChoicesContainer
        userRole={userRole}
        handleOptionClick={handleOptionClick} />
    </div>
  )
}

Menu.propTypes = {
  menuOpen: PropTypes.bool.isRequired,
  handleOptionClick: PropTypes.func.isRequired,
  setMenuOpen: PropTypes.func.isRequired,
}
