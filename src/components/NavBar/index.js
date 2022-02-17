import React from 'react'
import inTulsaLogo from '../../assets/images/inTulsa-logo.svg';

export default function NavBar() {
  return (
    <nav id="navbar" className='flex justify-between px-20 py-5'>
      <img src={inTulsaLogo} alt="logo" />
      <div>
        <button className='h-20 w-56 text-cyan text-xl font-semibold mr-2.5'>Login</button>
        <button className='h-20 w-56 bg-cyan text-xl text-white font-semibold ml-2.5'>Join</button>
      </div>
    </nav>
  )
}
