import React from 'react'
import inTulsaLogo from '../../assets/images/inTulsa-logo.png';
import inTulsaLogoText from '../../assets/images/inTulsa-logo-text.svg';
import useWindowDimensions from '../../utils/windowDimensions';

function MobileNav() {
  return (
    <nav id="navbar" className='flex justify-between bg-darkBlue md:px-20 md:py-5'>
      {/* Hamburger Menu */}
      <div>
        <div id='line1' className='w-8 h-8 bg-blue'></div>
      </div>
      <img src={inTulsaLogo} alt='logo' />
      <div>
        <button className='h-20 w-56 text-cyan text-xl font-semibold mr-2.5'>Login</button>
        <button className='h-20 w-56 bg-cyan text-xl text-white font-semibold ml-2.5'>Join</button>
      </div>
    </nav>
  )
}

function DesktopNav() {
  return (
    <nav id="navbar" className='flex justify-between px-20 py-5'>
      <img src={inTulsaLogoText} alt='logo' />
      <div>
        <button className='h-20 w-56 text-cyan text-xl font-semibold mr-2.5'>Login</button>
        <button className='h-20 w-56 bg-cyan text-xl text-white font-semibold ml-2.5'>Join</button>
      </div>
    </nav>
  )
}

export default function NavBar() {
  const { width } = useWindowDimensions();

  return width > 768 ? <DesktopNav /> : <MobileNav />;
}
