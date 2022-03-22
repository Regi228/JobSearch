import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import searchWhite from '../../assets/images/search-white.webp';
import * as ROUTES from '../../routes';

export default function LoggedInNav() {
  return (
    <nav className='h-30 flex justify-between'>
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
      </div>
    </nav>
  )
}