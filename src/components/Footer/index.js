import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import inTulsaLogo from '../../assets/images/inTulsa-logo-text.svg';
import linkedInIcon from './assets/linkedin-circle.svg';
import twitterIcon from './assets/twitter-circle.svg';
import facebookIcon from './assets/facebook-circle.svg';
import instagramIcon from './assets/instagram-circle.svg';
import youtubeIcon from './assets/youtube-circle.svg';

const linkStyles = 'hover:text-royalBlue mt-3 ';
const linkColor = 'text-slateGray ';
const hoverTranslate = 'hover:-translate-y-1 ';
const socialLinkMargin = 'mr-16 ';

export default function Footer() {
  function handleBackToTopClick() {
    window.scrollTo(0, 0);
  }

  return (
    <div
      id='footer'
      className='flex flex-col mt-50'>
      {/* Bottom Nav */}
      <div className='flex justify-evenly px-26 py-40 bg-smokeGray'>
        {/* Left Column */}
        <div className='flex flex-col'>
          <img
            src={inTulsaLogo}
            alt="logo"
            className='-ml-4 mb-3' />
          <a
            href={ROUTES.gMapsIntulsa}
            target='_blank'
            className='text-slateGray leading-7 mb-10 hover:underline hover:decoration-cyan'
            rel="noreferrer">
            36 E Cameron St, <br />Tulsa, OK 74103, USA
          </a>
          <a
            href={ROUTES.mailToIntulsa}
            target='_blank'
            className='text-cyan hover:underline hover:text-royalBlue hover:decoration-royalBlue'
            rel="noreferrer">
            info@intulsa.com
          </a>
        </div>
        {/* Middle Column */}
        <div>
          <ul>
            {/* TODO: Point these links to correct spots and use Link from react-router */}
            <li className='flex flex-col text-md'>
              <Link
                to={ROUTES.root}
                aria-current='page'
                className={linkStyles + 'font-bold text-royalBlue'}>HOME</Link>
              <Link
                to={ROUTES.careerSeekers}
                className={linkStyles + linkColor}>Career Seekers</Link>
              <Link
                to={ROUTES.softwareEngineering}
                className={linkStyles + linkColor}>– Software &amp; Engineering</Link>
              <Link
                to={ROUTES.salesBizDev}
                className={linkStyles + linkColor}>– Sales &amp; Biz Dev</Link>
              <Link
                to={ROUTES.operations}
                className={linkStyles + linkColor}>–&nbsp;Operations</Link>
              <Link
                to={ROUTES.companies}
                className={linkStyles + linkColor}>Companies</Link>
              <Link
                to={ROUTES.about}
                className={linkStyles + linkColor}>About</Link>
              <Link
                to={ROUTES.lifeInTulsa}
                className={linkStyles + linkColor}>Life in Tulsa</Link>
              <Link
                to={ROUTES.blog}
                className={linkStyles + linkColor}>Blog</Link>
            </li>
          </ul>
        </div>
        {/* Right Column */}
        <div className='flex flex-col text-md text-slateGray'>
          <ul className='mb-11'>
            <li className='flex flex-col'>
              <a
                href={ROUTES.careersInTulsa}
                className={linkStyles + 'font-bold'}>CAREERS IN TULSA</a>
              <a
                href={ROUTES.exploreCareers}
                className={linkStyles}>Explore Career Openings</a>
              <a
                href={ROUTES.joinTalentNetwork}
                className={linkStyles}>Join Our Talent Network</a>
            </li>
          </ul>
          <ul className='mb-11'>
            <li className='flex flex-col'>
              <a
                href="#"
                className={linkStyles + 'font-bold'}>AFFILIATED PROGRAMS</a>
              <a
                href={ROUTES.intulsa}
                className={linkStyles}>InTulsa</a>
              <a
                href={ROUTES.tulsaRemote}
                className={linkStyles}>Tulsa Remote</a>
              <a
                href={ROUTES.campusTulsa}
                className={linkStyles}>Campus Tulsa </a>
            </li>
          </ul>
        </div>
      </div>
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
        <div className='text-gray w-1/2 text-xs font-bold m-auto'>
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
