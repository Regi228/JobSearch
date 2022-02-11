import React from 'react'
import inTulsaLogo from '../../assets/images/inTulsa-logo.svg';

export default function NavBar() {
  return (
    <nav className='flex justify-between'>
      <img src={inTulsaLogo} alt="logo" />
      <div className=''>
        <button className=''>Login</button>
        <button className=''>Join</button>
      </div>
    </nav>
  )
}
