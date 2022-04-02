import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import GlobalSearch from '../GlobalSearch';
import NavMenu from '../NavMenu';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';

export default function NavBar() {

  function handleNewResults(resultsArr) {
    // TODO: Display results under search bar
    console.log(resultsArr);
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
      { renderGlobalSearch(handleNewResults) }
      {/* Nav Menu */}
      <NavMenu />
    </nav>
  )
}

function renderGlobalSearch(handleNewResults) {
  const loggedIn = AuthService.loggedIn();
  
  if ( loggedIn ) {
    return <GlobalSearch handleNewResults={handleNewResults} />
  }
  return null;
}