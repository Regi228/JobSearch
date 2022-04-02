import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import accountIcon from '../../assets/images/account-icon-blue.svg';
import AuthService from '../../services/auth';
import LoggedOutButtons from './LoggedOutButtons';
import LoggedInButtons from './LoggedInButtons';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

export default function NavMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleMenuClick() {
    setMenuOpen(menuOpen => !menuOpen);
  }

  function handleOptionClick(e) {
    setMenuOpen(false);
    if ( e.currentTarget.id === 'logout' ) {
      AuthService.logout();
    }
  }
  
  const borderStyles = menuOpen ? 'border-t-2 border-l-2 border-r-2 rounded-t-2xl' : 'border-2 rounded-2xl'
  const buttonStyles = 'h-18 w-40 px-6 flex items-center justify-between border-lightGray border-solid ' + borderStyles;
  return (
    <div className='relative'>
      <button 
        className={buttonStyles}
        onClick={handleMenuClick}  
      >
        <div className='w-8 h-8 ml-2 flex flex-col justify-between'>
          <div className='border-blue border-solid border-2'></div>
          <div className='border-blue border-solid border-2'></div>
          <div className='border-blue border-solid border-2'></div>
        </div> 
        <img
          src={accountIcon}
          alt='account icon'
          className='h-12'/>
      </button>
      <Menu 
        key={menuOpen}
        menuOpen={menuOpen} 
        handleOptionClick={handleOptionClick} 
        setMenuOpen={setMenuOpen} />
    </div>
  )
}

function Menu({ menuOpen, handleOptionClick, setMenuOpen }) {
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  /* Close dropdown on any outside clicks */
  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, setMenuOpen);
  }, [menuOpen]);

  if ( !menuOpen ) {
    return null;
  }
  return (
    <div 
      className='absolute right-0 w-90 border-blue border-solid border-2 rounded-b-2xl rounded-l-2xl shadow-resultCardShadow z-10'
      ref={menuRef}
    >
      { renderMenuButtons(handleOptionClick) }
    </div>
  )
}

Menu.propTypes = {
  menuOpen: PropTypes.bool.isRequired,
  handleOptionClick: PropTypes.func.isRequired,
  setMenuOpen: PropTypes.func.isRequired,
}

function renderMenuButtons(handleOptionClick) {
  const loggedIn = AuthService.loggedIn();

  if ( loggedIn ) {
    const userRole = AuthService.getProfile().role;
    return <LoggedInButtons 
      userRole={userRole}
      handleOptionClick={handleOptionClick} />
  } 
  return <LoggedOutButtons handleOptionClick={handleOptionClick} />
}