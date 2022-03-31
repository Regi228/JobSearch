import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import accountIcon from '../../assets/images/account-icon-blue.svg';
import AuthService from '../../services/auth';
// import {
//   candidateChoices,
//   companyChoices,
//   coordinatorChoices
// } from '../SideNav/utils';
import * as ROUTES from '../../routes';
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
  
  const buttonStyles = menuOpen ? 'border-t-2 border-l-2 border-r-2 rounded-t-2xl' : 'border-2 rounded-2xl'
  
  return (
    <div className='relative'>
      <button 
        className={'h-18 w-40 px-6 flex items-center justify-between border-lightGray border-solid ' + buttonStyles}
        onClick={handleMenuClick}  
      >
        <div className='w-8 h-7 ml-2 flex flex-col justify-between'>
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

const linkStyles = 'flex items-center w-full h-16 pl-6 bg-white hover:bg-blue text-blue hover:text-white cursor-pointer ';
const topLinkStyles = linkStyles + 'rounded-tl-xl';
const bottomLinkStyles = linkStyles + 'rounded-b-xl';
const spanStyles = 'text-md font-bold ';
const hrStyles = 'border-blue ';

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
      className='absolute right-0 w-60 border-blue border-solid border-2 rounded-b-2xl rounded-l-2xl shadow-resultCardShadow z-10'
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
    return <LoggedInButtons handleOptionClick={handleOptionClick} />
  } else {
    return <LoggedOutButtons handleOptionClick={handleOptionClick} />
  }
}

function LoggedInButtons({ handleOptionClick }) {
  return (<>
    <Link 
      to={ROUTES.settings}
      onClick={handleOptionClick}
      className={topLinkStyles}
    >
      <span className={spanStyles}>Settings</span>
    </Link>
    <hr className={hrStyles} />
    <div 
      id='logout'
      onClick={handleOptionClick}
      className={bottomLinkStyles}
    >
      <span className={spanStyles}>Logout</span>
    </div>
  </>)
}

LoggedInButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired,
}

function LoggedOutButtons({ handleOptionClick }) {
  return (<>
    <Link 
      to={ROUTES.login}
      onClick={handleOptionClick}
      className={topLinkStyles}
    >
      <span className={spanStyles}>Login</span>
    </Link>
    <hr className={hrStyles} />
    <Link 
      to={ROUTES.signup}
      onClick={handleOptionClick}
      className={bottomLinkStyles}
    >
      <span className={spanStyles}>Signup</span>
    </Link>
  </>)
}

LoggedOutButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired,
}