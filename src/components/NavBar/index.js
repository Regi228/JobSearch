import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import searchWhite from '../../assets/images/search-white.webp';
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
    return (
      <div className='h-24 hidden md:flex items-center w-120 ml:w-160 lg:w-200 xl:w-240 border-lightGray border-solid border-2 rounded-2xl pl-8 ml:pl-16 pr-4'>
        <div className='h-16 w-16 mr-10 bg-blue rounded-full flex justify-center items-center'>
          <img
            src={searchWhite}
            alt='search icon'
            className='h-5/6'/>
        </div>
        <GlobalSearch handleNewResults={handleNewResults} />
      </div>
    )
  }
  return null;
}