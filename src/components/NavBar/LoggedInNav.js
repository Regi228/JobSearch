import { useState } from 'react';
import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import searchWhite from '../../assets/images/search-white.webp';
import GlobalSearch from '../GlobalSearch';
import accountIcon from '../../assets/images/account-icon-blue.svg';
import * as ROUTES from '../../routes';

function renderMenu(openMenu) {
  if ( !openMenu ) {
    return null;
  }

  return (
    <ul className='absolute'>
      <li>Account</li>
      <li>Logout</li>
    </ul>
  )
}

export default function LoggedInNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNewResults(resultsArr) {
    // TODO: Display results under search bar
    console.log(resultsArr);
  }

  function handleMenuClick() {
    setMenuOpen(menuOpen => !menuOpen);
  }

  return (
    <nav className='h-30 pl-16 pr-20 flex justify-between items-center'>
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Global Search */}
      <div className='flex items-center h-24 w-240 border-lightGray border-solid border-2 rounded-2xl pl-16 pr-4'>
        <div className="h-16 w-16 mr-10 bg-blue rounded-full flex justify-center items-center">
          <img
            src={searchWhite}
            alt="search icon"
            className='h-5/6'/>
        </div>
        <GlobalSearch
          handleNewResults={handleNewResults}
        />
      </div>
      {/* Nav Menu */}
      <div className='relative'>
        <button 
          className='h-18 w-40 px-6 flex items-center justify-between border-lightGray border-solid border-2 rounded-2xl'
          onClick={handleMenuClick}  
        >
          <div className='w-8 h-8 ml-1 flex flex-col justify-between'>
            <div className='border-blue border-solid border-2'></div>
            <div className='border-blue border-solid border-2'></div>
            <div className='border-blue border-solid border-2'></div>
          </div> 
          <img
            src={accountIcon}
            alt='account icon'
            className='h-5/6'/>
        </button>
        { renderMenu(menuOpen) }
      </div>
    </nav>
  )
}