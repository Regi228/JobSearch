import inTulsaLogo from '../../assets/images/inTulsa-logo-text.svg';
import linkedInIcon from '../../assets/images/linkedin-circle.svg';
import twitterIcon from '../../assets/images/twitter-circle.svg';
import facebookIcon from '../../assets/images/facebook-circle.svg';
import instagramIcon from '../../assets/images/instagram-circle.svg';
import youtubeIcon from '../../assets/images/youtube-circle.svg';

const linkStyles = 'hover:text-blue mt-3 ';
const linkColor = 'text-slateGray ';
const hoverTranslate = 'hover:-translate-y-1 ';
const socialLinkMargin = 'mr-16 ';

export default function Footer() {
  return (
    <div
      id='footer'
      className='flex flex-col font-roboto'>
      {/* Bottom Nav */}
      <div className='flex justify-evenly px-26 py-40 bg-smokeGray'>
        {/* Left Column */}
        <div className='flex flex-col'>
          <img
            src={inTulsaLogo}
            alt="logo"
            className='-ml-4 mb-3' />
          <a
            href='https://www.google.com/maps/place/36+E+Cameron+St,+Tulsa,+OK+74103,+USA'
            target='_blank'
            className='text-slateGray leading-7 mb-10 hover:underline hover:decoration-cyan'
            rel="noreferrer">
            36 E Cameron St, <br />Tulsa, OK 74103, USA
          </a>
          <a
            href='mailto:info@intulsa.com?subject=Message%20from%20Talent%20InTulsa%20website'
            target='_blank'
            className='text-cyan hover:underline hover:text-blue hover:decoration-blue'
            rel="noreferrer">
            info@intulsa.com
          </a>
        </div>
        {/* Middle Column */}
        <div>
          <ul>
            {/* TODO: Point these links to correct spots and use Link from react-router */}
            <li className='flex flex-col text-md'>
              <a
                href='/'
                aria-current='page'
                className={linkStyles + 'font-bold text-blue'}>HOME</a>
              <a
                href='/career-seeker'
                className={linkStyles + linkColor}>Career Seekers</a>
              <a
                href='/software-engineering'
                className={linkStyles + linkColor}>– Software &amp; Engineering</a>
              <a
                href='/sales-business-development'
                className={linkStyles + linkColor}>– Sales &amp; Biz Dev</a>
              <a
                href='/operations'
                className={linkStyles + linkColor}>–&nbsp;Operations</a>
              <a
                href='/companies'
                className={linkStyles + linkColor}>Companies</a>
              <a
                href='/about'
                className={linkStyles + linkColor}>About</a>
              <a
                href='/life-in-tulsa'
                className={linkStyles + linkColor}>Life in Tulsa</a>
              <a
                href='/blog'
                className={linkStyles + linkColor}>Blog</a>
            </li>
          </ul>
        </div>
        {/* Right Column */}
        <div className='flex flex-col text-md text-slateGray'>
          <ul className='mb-11'>
            <li className='flex flex-col'>
              <a
                href="https://careers.intulsa.com/"
                className={linkStyles + 'font-bold'}>CAREERS IN TULSA</a>
              <a
                href="https://careers.intulsa.com/?utm_source=talentwebsite&amp;utm_medium=web&amp;utm_campaign=footer"
                className={linkStyles}>Explore Career Openings</a>
              <a
                href="https://jobs.intulsa.com/talent-network?utm_source=talentwebsite&amp;utm_medium=web&amp;utm_campaign=footer"
                className={linkStyles}>Join Our Talent Network</a>
            </li>
          </ul>
          <ul className='mb-11'>
            <li className='flex flex-col'>
              <a
                href="#"
                className={linkStyles + 'font-bold'}>AFFILIATED PROGRAMS</a>
              <a
                href="http://intulsa.com"
                className={linkStyles}>InTulsa</a>
              <a
                href="http://tulsaremote.com"
                className={linkStyles}>Tulsa Remote</a>
              <a
                href="http://campustulsa.com"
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
              href='https://www.linkedin.com/company/talent-intulsa/?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu'
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={linkedInIcon}
                alt="linkedIn" />
            </a>
            <a
              href='https://twitter.com/talentintulsa?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu'
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={twitterIcon}
                alt="twitter" />
            </a>
            <a
              href='https://www.facebook.com/talentintulsa?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu'
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={facebookIcon}
                alt="facebook" />
            </a>
            <a
              href='https://www.instagram.com/talentintulsa/?utm_source=talentwebsite&utm_medium=web&utm_campaign=footer-menu'
              className={hoverTranslate + socialLinkMargin}
              target='_blank'
              rel="noreferrer">
              <img
                src={instagramIcon}
                alt="instagram" />
            </a>
            <a
              href='https://www.youtube.com/channel/UCkIjDMz9QaOBZgXVgwYoyNA/videos'
              target='_blank'
              className={hoverTranslate}
              rel="noreferrer">
              <img
                src={youtubeIcon}
                alt="youtube" />
            </a>
          </div>
          {/* Back to Top */}
          <a
            href='#navbar'
            className='w-72 h-19 border-white border-2 border-solid rounded-full py-3 bg-darkGray transition-transform duration-300 hover:-translate-y-1.5'>
            <p className='text-white text-md text-center'>BACK TO TOP</p>
          </a>
        </div>
      </div>
      {/* Copyright / Privacy Policy / TOS */}
      <div className='flex justify-center bg-darkGray h-28'>
        {/* TODO: Change anchor tag links to correct Privacy Policy and TOS links */}
        <div className='text-gray w-1/2 text-sm font-bold m-auto'>
          <span>© 2022 Talent inTulsa initiatives, LLC. All rights reserved | </span>
          <a
            href='/'
            className='text-blue hover:underline'>
              Privacy Policy
          </a>
          <span> | </span>
          <a
            href='/'
            className='text-blue hover:underline'>
              Terms of Service
          </a>
        </div>
      </div>
    </div>
  )
}
