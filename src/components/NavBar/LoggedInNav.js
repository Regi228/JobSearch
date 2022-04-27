import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/intulsa-talent-careers.svg';
import chevronDownBlue from '../../assets/images/down-chevron-blue.svg';
import GlobalSearch from '../GlobalSearch';
import NavMenu from '../NavMenu';
import { ImSearch } from 'react-icons/im';
import { FaRegBell } from 'react-icons/fa';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';
import useWindowDimensions from '../../hooks/windowDimensions';
import { formatAvatarUrl } from '../../utils/formatFunctions';

export default function NavBar() {
  const { width } = useWindowDimensions();
  const profile = AuthService.getProfile();
  console.log(profile);
  const avatarUrl = formatAvatarUrl(profile.avatar, profile.firstname, profile.lastname);
  
  if ( width < 1280 ) {
    return <MobileNavBarLayout 
      avatarUrl={avatarUrl} 
      profile={profile}
    />
  } else {
    return <DesktopNavBarLayout 
      avatarUrl={avatarUrl} 
      profile={profile}
    />
  }
}

function MobileNavBarLayout({ avatarUrl, profile }) {
  profile;
  avatarUrl;
  return (
    <nav className='shadow-md bg-white fixed top-0 left-0 right-0 z-50 '>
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
        <GlobalSearch placeholder='Search...' />
      </div>
    </nav>
  )
}

MobileNavBarLayout.propTypes = {
  avatarUrl: PropTypes.string.isRequired,
  profile: PropTypes.object.isRequired
}

function DesktopNavBarLayout({ avatarUrl, profile }) {
  return (
    <nav className='h-44 pl-14 pr-10 flex justify-between items-center shadow-md bg-white fixed top-0 left-0 right-0 z-50 '>
      {/* Logo */}
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Nav Menu */}
      <div className='flex items-center font-spaceGrotesk'>
        <ImSearch className='fill-blue h-9 w-9 mx-6 cursor-pointer' />
        <div className='relative mx-6 cursor-pointer'>
          <FaRegBell className='fill-blue h-10 w-10' />
          { renderActiveAlertsDot() }
        </div>
        {/* Dropdown Menu */}
        <div className='flex items-center h-24 bg-blue-bg rounded-md pl-6 ml-6 mr-10 cursor-pointer'>
          <img
            src={avatarUrl}
            alt='avatar'
            className='h-16 w-16 rounded-full'
          />
          <span className='text-lg text-blue ml-7'>{ profile.firstname || 'Firstname' /* Remove conditional when backend returns firstname in JWT */ }</span>
          <img
            src={chevronDownBlue}
            alt='chevron'
            className='h-5 w-7 mx-8'
          />
        </div>
      </div>
    </nav>
  )
}

DesktopNavBarLayout.propTypes = {
  avatarUrl: PropTypes.string.isRequired,
  profile: PropTypes.object.isRequired
}

function renderActiveAlertsDot() {
  return (
    <div className='absolute right-0 top-1'>
      <div className='bg-alertRed h-4 w-4 rounded-full'></div>
    </div>
  )
}