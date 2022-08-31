import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/intulsa-talent-careers.svg';
import chevronDownBlue from '../../assets/images/down-chevron-blue.svg';
import SearchMinified from '../SearchMinified';
import Notification from '../Notification';
import NavMenu from '../NavMenu';
import { ImSearch } from 'react-icons/im';
import { FaRegBell } from 'react-icons/fa';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';
import useWindowDimensions from '../../hooks/windowDimensions';
import { formatAvatarUrl } from '../../utils/formatFunctions';

export default function NavBar() {
  const { width } = useWindowDimensions();

  if ( width < 1280 ) {
    return <MobileNavBarLayout />
  } else {
    return <DesktopNavBarLayout />
  }
}

function MobileNavBarLayout() {
  return (
    <nav className='shadow-md bg-white fixed top-0 left-0 right-0 z-50 '>
      <div className='h-30 px-8 flex justify-between items-center'>
        <Link to={ROUTES.root}>
          <img
            className='basis-2/5 my-8 w-3/4'
            src={inTulsaLogoText}
            alt='logo'
          />
        </Link>
        <SearchMinified imgClass='basis-1/5 ' />
        <Notification imgClass='basis-1/5 ' />
        {/* Nav Menu */}
        <NavMenu className='basis-1/5' />
      </div>
      {/* Global Search */}
    </nav>
  )
}

function DesktopNavBarLayout() {
  return (
    <nav className='h-44 pl-14 pr-10 flex justify-between items-center shadow-md bg-white fixed top-0 left-0 right-0 z-50 test '>
      {/* Logo */}
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Nav Menu */}
      <div className='flex items-center font-spaceGrotesk'>
        <ImSearch className='fill-royalBlue h-9 w-9 mx-6 cursor-pointer' />
        <div className='relative mx-6 cursor-pointer'>
          <FaRegBell className='fill-royalBlue h-10 w-10' />
          { renderActiveAlertsDot() }
        </div>
        {/* Dropdown Menu */}
        <DropdownMenu />
      </div>
    </nav>
  )
}

function DropdownMenu() {
  const [ isOpen, setIsOpen ] = useState(false);
  const [ firstRender, setFirstRender ] = useState(true);
  const profile = AuthService.getProfile();
  const avatarUrl = formatAvatarUrl(profile.avatar, profile.firstname, profile.lastname);

  function handleClick() {
    setIsOpen(isOpen => !isOpen);
    if ( firstRender ) {
      setFirstRender(false);
    }
  }

  let chevronStyles = 'h-5 w-7 mx-8 ';
  if ( isOpen ) {
    chevronStyles += 'animate-spin';
  } else if ( !firstRender && !isOpen ) {
    chevronStyles += 'animate-spin-reverse';
  }
  return (
    <div className='relative ml-6 mr-10'>
      <div
        className='flex items-center h-24 bg-royalBlue-bg rounded-md pl-6 cursor-pointer'
        onClick={handleClick}
      >
        <img
          src={avatarUrl}
          alt='avatar'
          className='h-16 w-16 rounded-full'
        />
        <span className='text-lg text-royalBlue ml-7'>{ profile.firstname || 'Firstname' /* Remove conditional when backend returns firstname in JWT */ }</span>
        <img
          src={chevronDownBlue}
          alt='chevron'
          className={chevronStyles}
        />
      </div>
      <DropdownContent isOpen={isOpen} />
    </div>
  )
}

function DropdownContent({ isOpen }) {
  if ( !isOpen ) {
    return null;
  }

  return (
    <div className='absolute top-full left-0'>
      <Link
        className='hover:bg-royalBlue hover:text-white cursor-pointer'
        to={ROUTES.logout}
      >
        Logout
      </Link>
    </div>
  )
}

DropdownContent.propTypes = {
  isOpen: PropTypes.bool.isRequired
}

function renderActiveAlertsDot() {
  return (
    <div className='absolute right-0 top-1'>
      <div className='bg-magenta h-4 w-4 rounded-full'></div>
    </div>
  )
}
