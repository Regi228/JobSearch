import React from 'react'
import inTulsaLogo from '../../assets/images/inTulsa-logo.png';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import accountIcon from '../../assets/images/account-icon.svg';
import useWindowDimensions from '../../hooks/windowDimensions';

function MobileNav() {
  return (
    <nav id="navbar" className='flex justify-between items-center bg-darkBlue px-5'>
      {/* Hamburger Menu */}
      <div className='hover:cursor-pointer'>
        <div id='line1' className='w-12 h-0 border-white border-solid border mt-2.5'></div>
        <div id='line2' className='w-10 h-0 border-white border-solid border mt-2.5'></div>
        <div id='line3' className='w-12 h-0 border-white border-solid border mt-2.5'></div>
      </div>
      {/* Logo */}
      <a href='#'>
        <img src={inTulsaLogo} alt='logo' />
      </a>
      {/* Account Icon */}
      <a href='#' className='flex items-center justify-center w-12 h-12'>
        <img src={accountIcon} alt='account icon' />
      </a>
    </nav>
  )
}

function DesktopNav() {
  return (
    <nav id="navbar" className='flex justify-between px-20 py-5'>
      {/* Logo */}
      <img src={inTulsaLogoText} alt='logo' />
      {/* Login / Join */}
      <div>
        <button className='h-20 w-56 text-cyan text-xl font-semibold mr-2.5'>Login</button>
        <button className='h-20 w-56 bg-cyan text-xl text-white font-semibold ml-2.5'>Join</button>
      </div>
    </nav>
  )
}

export default function NavBar() {
  const { width } = useWindowDimensions();

  return width < 768 ? <MobileNav /> : <DesktopNav />;
}
