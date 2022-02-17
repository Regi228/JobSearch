// TODO: REMOVE WHEN DONE
import footerScreen from '../../assets/images/footer-screen.png';

import linkedInIcon from '../../assets/images/linkedin.svg';
import twitterIcon from '../../assets/images/twitter.svg';
import facebookIcon from '../../assets/images/facebook.svg';
import instagramIcon from '../../assets/images/instagram.svg';
import youtubeIcon from '../../assets/images/youtube.svg';

export default function Footer() {
  return (
    <div id='footer' className='flex flex-col'>
      {/* Bottom Nav */}
      <div className='flex justify-center'>
          <div className='flex flex-col'></div>
          <div className='flex flex-col'></div>
          <div className='flex flex-col'></div>
      </div>
      <img src={footerScreen} alt="logo" />
      {/* Social Links */}
      <div className='h-76 bg-slateGray flex justify-center items-center'>
        <div className='flex'>
          <a href='#'>
            <img src={linkedInIcon} alt="linkedIn" />
          </a>
          <a href='#'>
            <img src={twitterIcon} alt="twitter" />
          </a>
          <a href='#'>
            <img src={facebookIcon} alt="facebook" />
          </a>
          <a href='#'>
            <img src={instagramIcon} alt="instagram" />
          </a>
          <a href='#'>
            <img src={youtubeIcon} alt="youtube" />
          </a>
        </div>
        {/* TODO: Change anchor tags to onClick that brings user to top of screen using JavaScript */}
        <a href='#navbar' className='w-72 h-19 border-white border-2 border-solid rounded-full py-3 bg-darkGray'>
          <p className='text-white text-md text-center'>BACK TO TOP</p>
        </a>
      </div>
      {/* Copyright / Privacy Policy / TOS */}
      <div className='flex justify-center bg-darkGray h-28'>
        {/* TODO: Change anchor tag links to correct Privacy Policy and TOS links */}
        <p className='text-gray w-1/2 text-sm font-bold m-auto'>© 2022 Talent inTulsa initiatives, LLC. All rights reserved | <a href='/' className='text-blue'>Privacy Policy</a> | <a href='/' className='text-blue'>Terms of Service</a></p> 
      </div>
    </div>
  )
}
