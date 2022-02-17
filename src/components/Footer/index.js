// TODO: REMOVE WHEN DONE
import footerScreen from '../../assets/images/footer-screen.png';

export default function Footer() {
  return (
    <div id='footer' className='flex flex-col'>
      {/* Bottom Nav */}
      <div className='flex justify-center'>
          <div className='flex flex-col'></div>
          <div className='flex flex-col'></div>
          <div className='flex flex-col'></div>
      </div>
      {/* Social Links */}
      <div>
        <div className=''></div>
        {/* TODO: Change anchor tags to onClick that brings user to top of screen using JavaScript */}
        <a href='#navbar' className=''></a>
      </div>
      {/* Copyright / Privacy Policy / TOS */}
      <img src={footerScreen} alt="logo" />
      <div className='flex justify-center bg-darkGray'>
        {/* TODO: Change anchor tag links to correct Privacy Policy and TOS links */}
        <p className='text-gray w-1/2 text-sm font-bold mx-auto my-6'>© 2022 Talent inTulsa initiatives, LLC. All rights reserved | <a href='/' className='text-blue'>Privacy Policy</a> | <a href='/' className='text-blue'>Terms of Service</a></p> 
      </div>
    </div>
  )
}
