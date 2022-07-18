import * as ROUTES from '../../routes';
import intulsaLogo from '../../assets/images/intulsa-logo-white-small.svg';
import intulsaTalentLogo from '../../assets/images/intulsa-talent-white-small.svg';
import intulsaBusinessLogo from '../../assets/images/inTulsa-business-logo-web-white.svg';

export default function Footer() {
  return (
    <div
      id='footer'
      className='flex flex-col'
    >
      {/* Social Links */}
      <div className='bg-midGrey flex justify-center items-center'>
        <div className='flex flex-col vw-900:flex-row justify-center items-center gap-[36px] vw-900:gap-[96px] w-full px-24 py-24'>
          {/* Dicover the InTulsa Network */}
          <p className='font-spaceGrotesk text-lightGrey'>DISCOVER THE INTULSA NETWORK</p>
          {/* Links Container */}
          <div className='flex flex-col vw-640:flex-row gap-[35px] vw-1024:gap-[96px]'>
            <a
              href='https://intulsa.com/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={intulsaLogo}
                alt='Intulsa'  
                className='w-auto h-auto'
              />
            </a>
            <a
              href='https://talent.intulsa.com/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={intulsaTalentLogo}
                alt='Intulsa Talent'  
                className='w-auto h-auto'
              />
            </a>
            <a
              href='https://business.intulsa.com/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={intulsaBusinessLogo}
                alt='Intulsa Logo'  
                className='w-auto h-auto'
              />
            </a>
          </div>
        </div>
      </div>
      {/* Copyright / Privacy Policy / TOS */}
      <div className='flex justify-center items-center bg-legal-bg h-28'>
        {/* TODO: Change anchor tag links to correct Privacy Policy and TOS links */}
        <div className='text-grey w-1/2 text-xs text-center'>
          <span>© 2022 Talent inTulsa initiatives, LLC. All rights reserved | </span>
          <a
            href={ROUTES.privacyPolicy}
            className='underline'
            target='_blank'
            rel='noreferrer'
          >
              Privacy Policy
          </a>
          <span> | </span>
          <a
            href={ROUTES.termsOfService}
            className='underline'
            target='_blank'
            rel='noreferrer'
          >
              Terms of Service
          </a>
        </div>
      </div>
    </div>
  )
}
