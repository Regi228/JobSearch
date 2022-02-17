// TODO: REMOVE WHEN DONE
import footerScreen from '../../assets/images/footer-screen.png';

import inTulsaLogo from '../../assets/images/inTulsa-logo.svg';
import linkedInIcon from '../../assets/images/linkedin.svg';
import twitterIcon from '../../assets/images/twitter.svg';
import facebookIcon from '../../assets/images/facebook.svg';
import instagramIcon from '../../assets/images/instagram.svg';
import youtubeIcon from '../../assets/images/youtube.svg';

export default function Footer() {
  return (
    <div id='footer' className='flex flex-col'>
      {/* Bottom Nav */}
      <div className='flex justify-center px-26 py-54 bg-smokeGray'>
          <div className='flex flex-col'>
            <img src={inTulsaLogo} alt="logo" />
            <a href='https://www.google.com/maps/place/36+E+Cameron+St,+Tulsa,+OK+74103,+USA' target='_blank' className=''>
              36 E Cameron St, <br />Tulsa, OK 74103
            </a>
          </div>
          <div className='flex flex-col'></div>
          <div className='flex flex-col'></div>
      </div>
      <img src={footerScreen} alt="logo" />
      {/* Social Links */}
      <div className='bg-slateGray flex justify-center items-center'>
        <div className='flex justify-between w-full px-50 py-24'>
          <div className='flex'>
            <a href='https://www.linkedin.com/company/talent-intulsa/?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu' className='mr-16'  target='_blank'>
              <img src={linkedInIcon} alt="linkedIn" />
            </a>
            <a href='https://twitter.com/talentintulsa?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu' className='mr-16'  target='_blank'>
              <img src={twitterIcon} alt="twitter" />
            </a>
            <a href='https://www.facebook.com/talentintulsa?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu' className='mr-16'  target='_blank'>
              <img src={facebookIcon} alt="facebook" />
            </a>
            <a href='https://www.instagram.com/talentintulsa/?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu' className='mr-16'  target='_blank'>
              <img src={instagramIcon} alt="instagram" />
            </a>
            <a href='https://www.youtube.com/channel/UCkIjDMz9QaOBZgXVgwYoyNA/videos' target='_blank'>
              <img src={youtubeIcon} alt="youtube" />
            </a>
          </div>
          <a href='#navbar' className='w-72 h-19 border-white border-2 border-solid rounded-full py-3 bg-darkGray'>
            <p className='text-white text-md text-center'>BACK TO TOP</p>
          </a>
        </div>
      </div>
      {/* Copyright / Privacy Policy / TOS */}
      <div className='flex justify-center bg-darkGray h-28'>
        {/* TODO: Change anchor tag links to correct Privacy Policy and TOS links */}
        <p className='text-gray w-1/2 text-sm font-bold m-auto'>© 2022 Talent inTulsa initiatives, LLC. All rights reserved | <a href='/' className='text-blue'>Privacy Policy</a> | <a href='/' className='text-blue'>Terms of Service</a></p> 
      </div>
    </div>
  )
}
