import * as ROUTES from '../../routes';
import linkedInIcon from './assets/linkedin-circle.svg';
import twitterIcon from './assets/twitter-circle.svg';
import facebookIcon from './assets/facebook-circle.svg';
import instagramIcon from './assets/instagram-circle.svg';
import youtubeIcon from './assets/youtube-circle.svg';

const hoverTranslate = 'hover:-translate-y-1 ';
const socialLinkMargin = 'mr-16 ';

export default function Footer() {
  function handleBackToTopClick() {
    window.scrollTo(0, 0);
  }

  return (
    <div
      id='footer'
      className='flex flex-col'>
      {/* Social Links */}
      <div className='bg-slateGray flex justify-center items-center'>
        <div className='flex justify-between w-full px-50 py-24'>
          {/* Links Container */}
          <div className='flex'>
            <a
              href={ROUTES.linkedin}
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={linkedInIcon}
                alt="linkedIn" 
              />
            </a>
            <a
              href={ROUTES.twitter}
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={twitterIcon}
                alt="twitter" 
              />
            </a>
            <a
              href={ROUTES.facebook}
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={facebookIcon}
                alt="facebook" 
              />
            </a>
            <a
              href={ROUTES.instagram}
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={instagramIcon}
                alt="instagram" 
              />
            </a>
            <a
              href={ROUTES.youtube}
              target='_blank'
              className={hoverTranslate}
              rel="noreferrer">
              <img
                src={youtubeIcon}
                alt="youtube"
              />
            </a>
          </div>
          {/* Back to Top */}
          <div
            onClick={handleBackToTopClick}
            className='w-72 h-19 border-white border-2 border-solid rounded-full py-3 bg-darkGray transition-transform duration-300 cursor-pointer hover:-translate-y-1.5'>
            <p className='text-white text-md text-center'>BACK TO TOP</p>
          </div>
        </div>
      </div>
      {/* Copyright / Privacy Policy / TOS */}
      <div className='flex justify-center bg-darkGray h-28'>
        {/* TODO: Change anchor tag links to correct Privacy Policy and TOS links */}
        <div className='text-midGrey w-1/2 text-xs font-bold m-auto'>
          <span>© 2022 Talent inTulsa initiatives, LLC. All rights reserved | </span>
          <a
            href={ROUTES.privacyPolicy}
            className='text-royalBlue hover:underline'>
              Privacy Policy
          </a>
          <span> | </span>
          <a
            href={ROUTES.termsOfService}
            className='text-royalBlue hover:underline'>
              Terms of Service
          </a>
        </div>
      </div>
    </div>
  )
}
