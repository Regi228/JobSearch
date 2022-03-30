import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import * as ROUTES from '../../routes';
import inTulsaLogo from '../../assets/images/inTulsa-logo-text.webp';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import accountIcon from '../../assets/images/account-icon.svg';
import useWindowDimensions from '../../hooks/windowDimensions';

const lineStyle = 'h-0 border-white border-solid border mt-2.5';
const buttonStyle = 'block h-20 w-56 text-center text-xl font-semibold py-2';

// TODO: Logged In Nav (see Figma Candidate View - Logged In - Dashboard)

function MobileNav({ route }) {
  console.log(route);
  return (
    <nav
      id="navbar"
      className='flex justify-between items-center bg-darkBlue px-5'>
      {/* Hamburger Menu */}
      <div className='hover:cursor-pointer'>
        <div
          id='line1'
          className={'w-12 ' + lineStyle}></div>
        <div
          id='line2'
          className={'w-10 ' + lineStyle}></div>
        <div
          id='line3'
          className={'w-12 ' + lineStyle}></div>
      </div>
      {/* TODO: Menu for hamburger menu */}
      {/* Logo */}
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogo}
          alt='logo' 
        />
      </Link>
      {/* Account Icon */}
      <div
        className='flex items-center justify-center w-12 h-12'>
        <img
          src={accountIcon}
          alt='account icon' 
        />
      </div>
      {/* TODO: Login/Join menu under account icon */}
    </nav>
  )
}

MobileNav.propTypes = {
  route: PropTypes.string.isRequired
}

function DesktopNav({ route }) {
  function renderDesktopAuthButtons(pathname) {
    // Only render both buttons if not on login or signup page
    if (pathname === ROUTES.signup) {
      return (
        <Link
          to={ROUTES.login}
          className={buttonStyle + ' mr-2.5 text-cyan'}>Login</Link>
      )
    } else if (pathname === ROUTES.login) {
      return (
        <Link
          to={ROUTES.signup}
          className={buttonStyle + ' ml-2.5 text-white bg-cyan'}>Join</Link>
      )
    } else {
      return (<>
        <Link
          to={ROUTES.login}
          className={buttonStyle + ' mr-2.5 text-cyan'}>Login</Link>
        <Link
          to={ROUTES.signup}
          className={buttonStyle + ' ml-2.5 text-white bg-cyan'}>Join</Link>
      </>)
    }
  }

  return (
    <nav
      id="navbar"
      className='flex justify-between items-center px-20 py-5'>
      {/* Logo */}
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Login / Join */}
      <div className='flex'>
        { renderDesktopAuthButtons(route) }
      </div>
    </nav>
  )
}
DesktopNav.propTypes = {
  route: PropTypes.string.isRequired
}

export default function NavBar() {
  const { width } = useWindowDimensions();
  const location = useLocation();

  if ( width < 768 ) {
    return <MobileNav route={location.pathname} />;
  } else {
    return <DesktopNav route={location.pathname} />;
  }
}