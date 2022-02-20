import inTulsaLogo from '../../assets/images/inTulsa-logo.png';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import accountIcon from '../../assets/images/account-icon.svg';
import useWindowDimensions from '../../hooks/windowDimensions';

function MobileNav() {
  return (
    <nav
      id="navbar"
      className='flex justify-between items-center bg-darkBlue px-5'>
      {/* Hamburger Menu */}
      <div className='hover:cursor-pointer'>
        <div
          id='line1'
          className='w-12 h-0 border-white border-solid border mt-2.5'></div>
        <div
          id='line2'
          className='w-10 h-0 border-white border-solid border mt-2.5'></div>
        <div
          id='line3'
          className='w-12 h-0 border-white border-solid border mt-2.5'></div>
      </div>
      {/* TODO: Menu for hamburger menu */}
      {/* Logo */}
      <a href='/'>
        <img
          src={inTulsaLogo}
          alt='logo' />
      </a>
      {/* Account Icon */}
      <a
        href='#'
        className='flex items-center justify-center w-12 h-12'>
        <img
          src={accountIcon}
          alt='account icon' />
      </a>
      {/* TODO: Login/Join menu under account icon */}
    </nav>
  )
}

function DesktopNav() {
  return (
    <nav
      id="navbar"
      className='flex justify-between items-center px-20 py-5'>
      {/* Logo */}
      <a href='/'>
        <img
          src={inTulsaLogoText}
          alt='logo' />
      </a>
      {/* Login / Join */}
      <div className='flex'>
        <a
          href='/login'
          className='block h-20 w-56 text-center text-cyan text-xl font-semibold mr-2.5 py-2'>Login</a>
        <a
          href='/signup'
          className='block h-20 w-56 text-center bg-cyan text-xl text-white font-semibold ml-2.5 py-2'>Join</a>
      </div>
    </nav>
  )
}

export default function NavBar() {
  const { width } = useWindowDimensions();

  return width < 768 ? <MobileNav /> : <DesktopNav />;
}
