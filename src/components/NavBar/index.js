import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import GlobalSearch from '../GlobalSearch';
import NavMenu from '../NavMenu';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';
import useWindowDimensions from '../../hooks/windowDimensions';

export default function NavBar() {
  const { width } = useWindowDimensions();
  
  if ( width < 900 ) {
    return <MobileNavBarLayout />
  } else {
    return <DesktopNavBarLayout />
  }
}

function MobileNavBarLayout() {
  return (
    <nav className='shadow-md pb-4 bg-white fixed top-0 left-0 right-0 z-50 '>
      <div className='h-30 pl-16 pr-20 flex justify-between items-center'>
        <Link to={ROUTES.root}>
          <img
            src={inTulsaLogoText}
            alt='logo'
          />
        </Link>
        {/* Nav Menu */}
        <NavMenu />
      </div>
      {/* Global Search */}
      <div className='flex justify-center'>
        { renderGlobalSearch() }
      </div>
    </nav>
  )
}

function DesktopNavBarLayout() {
  return (
    <nav className='h-30 pl-16 pr-20 flex justify-between items-center shadow-md bg-white fixed top-0 left-0 right-0 z-50 '>
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Global Search */}
      { renderGlobalSearch() }
      {/* Nav Menu */}
      <NavMenu />
    </nav>
  )
}

function renderGlobalSearch() {
  const loggedIn = AuthService.loggedIn();
  
  if ( loggedIn ) {
    return <GlobalSearch 
      placeholder='Search...' />
  }
  return null;
}