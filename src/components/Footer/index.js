import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import intulsaLogo from '../../assets/images/intulsa-logo-white-small.svg';
import intulsaTalentLogo from '../../assets/images/intulsa-talent-white-small.svg';
import intulsaBusinessLogo from '../../assets/images/inTulsa-business-logo-web-white.svg';

import intulsaFooterWhite from '../../assets/images/talent-intulsa-white-small.svg';
import inTulsaFooter from '../../assets/images/intulsa-talent-network.svg';

// Social Icons
import linkedin from '../../assets/icons/social/social_linkedin_grey.svg';
import twitter from '../../assets/icons/social/social_twitter.svg';
import facebook from '../../assets/icons/social/social_facebook.svg';
import instagram from '../../assets/icons/social/social_instagram.svg';
import youtube from '../../assets/icons/social/social_youtube.svg';

const socialIconStyle = 'w-18 h-18 ml-8';

export default function Footer() {
  return (<>
    <NavFooter />
    <div className='flex py-24 px-[15%] items-center justify-center bg-royalBlue'>
      <img
        src={intulsaFooterWhite}
        className='w-56 h-auto mr-18'
      />
      <a href={ROUTES.linkedin}>
        <img
          src={linkedin}
          className={socialIconStyle}
        />
      </a>
      <a href={ROUTES.twitter}>
        <img
          src={twitter}
          className={socialIconStyle}
        />
      </a>
      <a href={ROUTES.facebook}>
        <img
          src={facebook}
          className={socialIconStyle}
        />
      </a>
      <a href={ROUTES.instagram}>
        <img
          src={instagram}
          className={socialIconStyle}
        />
      </a>
      <a href={ROUTES.youtube}>
        <img
          src={youtube}
          className={socialIconStyle}
        />
      </a>
    </div>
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
  </>)
}

function NavFooter() {

  const blueLinkStyle = 'text-md text-royalBlue font-spaceGrotesk font-semibold mb-8';
  const addressLinkStyle = 'text-md text-zinc-700 mb-6';
  const linkStyle = 'text-md zinc-800 mb-4';

  return(<>
    <div className='py-24 px-[10%] flex'>
      <div className='flex flex-col basis-6/12'>
        <img
          src={inTulsaFooter}
          className='w-[250px] h-auto mb-12'
        />
        <Link
          to={ROUTES.signup}
          className={blueLinkStyle}
        >Create Account
        </Link>
        <Link
          to={ROUTES.login}
          className={blueLinkStyle}
        >Login
        </Link>
        <a
          href={ROUTES.mailToIntulsa}
          className={addressLinkStyle}
        >info@talentintulsa.com
        </a>
        <a
          href={ROUTES.gMapsIntulsa}
          className={addressLinkStyle}
        >
          <p>36 E Cameron St, Tulsa,</p>
          <p>OK, 74103, USA</p>
        </a>
      </div>
      <div className='flex flex-col basis-3/12'>
        <Link
          to={ROUTES.landingPage}
          className={linkStyle}
        >Home
        </Link>
        <Link
          to={ROUTES.careers}
          className={linkStyle}
        >Find Careers
        </Link>
        <Link
          to={ROUTES.companies}
          className={linkStyle}
        >Browse Companies
        </Link>
        <Link
          to={ROUTES.intulsa}
          className={linkStyle}
        >Our Website
        </Link>
      </div>
      <div className='flex flex-col basis-3/12'>
        <a
          href="/careers"
          className={linkStyle}
        >
          Software & Enginering Job Openings
        </a>
        <a
          href="/careers"
          className={linkStyle}
        >
          Sales & Business Developement Job Openings
        </a>
        <a
          href="/careers"
          className={linkStyle}
        >
          Operations Job Openings
        </a>
        <a
          href="/careers"
          className={linkStyle}
        >
          Marketing Job Openings
        </a>
        <a
          href="/careers"
          className={linkStyle}
        >
          Finance Job Openings
        </a>
        <a
          href="/careers"
          className={linkStyle}
        >
          Tulsa Jobs
        </a>
      </div>
    </div>
    <div className='text-center'>
      <button
        className='outline outline-2 focus:outline focus:outline-2 outline-royalBlue rounded-lg text-lg text-royalBlue py-6 px-12 mb-12'
        onClick={() => {
          window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
        }}>Back to Top
        </button>
    </div>
  </>)
}
