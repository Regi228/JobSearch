import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import GlobalSearch from '../GlobalSearch';
import NavMenu from '../NavMenu';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';
import PropTypes from 'prop-types';
import useWindowDimensions from '../../hooks/windowDimensions';

export default function NavBar() {
  const { width } = useWindowDimensions();

  function handleNewResults(resultsArr) {
    // TODO: Display results under search bar
    console.log(resultsArr);
  }
  
  if ( width < 900 ) {
    return <MobileNavBarLayout handleNewResults={ handleNewResults } />
  } else {
    return <DesktopNavBarLayout handleNewResults={ handleNewResults } />
  }
}

function MobileNavBarLayout({ handleNewResults }) {
  return (
    <nav className=''>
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
        { renderGlobalSearch(handleNewResults) }
      </div>
    </nav>
  )
}

MobileNavBarLayout.propTypes = {
  handleNewResults: PropTypes.func.isRequired
}

function DesktopNavBarLayout({ handleNewResults }) {
  return (
    <nav className='h-30 pl-16 pr-20 flex justify-between items-center'>
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Global Search */}
      { renderGlobalSearch(handleNewResults) }
      {/* Nav Menu */}
      <NavMenu />
    </nav>
  )
}

DesktopNavBarLayout.propTypes = {
  handleNewResults: PropTypes.func.isRequired
}

function renderGlobalSearch(handleNewResults) {
  const loggedIn = AuthService.loggedIn();
  
  if ( loggedIn ) {
    return <GlobalSearch 
      handleNewResults={handleNewResults}
      placeholder='Search...' />
  }
  return null;
}