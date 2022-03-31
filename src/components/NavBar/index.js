import { useState } from 'react';
import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import searchWhite from '../../assets/images/search-white.webp';
import GlobalSearch from '../GlobalSearch';
import accountIcon from '../../assets/images/account-icon-blue.svg';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNewResults(resultsArr) {
    // TODO: Display results under search bar
    console.log(resultsArr);
  }

  function handleMenuClick() {
    setMenuOpen(menuOpen => !menuOpen);
  }
  
  const buttonStyles = menuOpen ? 'border-t-2 border-l-2 border-r-2 rounded-t-2xl' : 'border-2 rounded-2xl'
  return (
    <nav className='h-30 pl-16 pr-20 flex justify-between items-center'>
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Global Search */}
      <div className='h-24 hidden md:flex items-center w-120 ml:w-160 lg:w-200 xl:w-240 border-lightGray border-solid border-2 rounded-2xl pl-8 ml:pl-16 pr-4'>
        <div className='h-16 w-16 mr-10 bg-blue rounded-full flex justify-center items-center'>
          <img
            src={searchWhite}
            alt='search icon'
            className='h-5/6'/>
        </div>
        <GlobalSearch
          handleNewResults={handleNewResults}
        />
      </div>
      {/* Nav Menu */}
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
        { renderMenu(menuOpen) }
      </div>
    </nav>
  )
}

const linkStyles = 'flex items-center w-full h-16 pl-6 bg-white hover:bg-blue text-blue hover:text-white cursor-pointer ';
const topLinkStyles = linkStyles + 'rounded-tl-xl';
const bottomLinkStyles = linkStyles + 'rounded-b-xl';
const spanStyles = 'text-md font-bold ';
const hrStyles = 'border-blue ';

function renderMenu(openMenu) {
  if ( !openMenu ) {
    return null;
  }

  return (
    <div className='absolute right-0 w-60 border-blue border-solid border-2 rounded-b-2xl rounded-l-2xl shadow-resultCardShadow z-10'>
      <Link 
        to={ROUTES.settings}
        className={topLinkStyles}
      >
        <span className={spanStyles}>Settings</span>
      </Link>
      <hr className={hrStyles} />
      { renderAuthButtons() }
    </div>
  )
}

function renderAuthButtons(linkStyles, spanStyles) {
  const loggedIn = AuthService.loggedIn();
  if ( loggedIn ) {
    return (
      <div 
        onClick={() => AuthService.logout()}
        className={bottomLinkStyles}
      >
        <span className={spanStyles}>Logout</span>
      </div>
    )
  } else {
    return (<>
      <Link 
        to={ROUTES.login}
        className={linkStyles}
      >
        <span className={spanStyles}>Login</span>
      </Link>
      <hr className={hrStyles} />
      <Link 
        to={ROUTES.signup}
        className={bottomLinkStyles}
      >
        <span className={spanStyles}>Signup</span>
      </Link>
    </>)
  }
}