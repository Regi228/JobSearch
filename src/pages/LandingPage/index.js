import officeImg from './assets/tulsa-14.webp';
import ExploreSearch from '../../components/ExploreSearch';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';

// Styles
const heroStyles = 'h-100 xs:h-110 md:h-120 lg:h-180 xl:h-230 relative -z-10 bg-cover ';
const heroMainBlockStyles = 'h-15 w-105 xs:h-22 xs:w-160 md:h-30 md:w-210 lg:h-45 lg:w-315 xl:h-60 xl:w-420 bg-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
const heroMainTextStyles = 'font-spaceGrotesk text-white text-center font-bold text-xs xs:text-md md:text-xl lg:text-h4 xl:text-h1 w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
const heroSubBlockStyles = 'bg-white h-10 w-80 xs:h-15 xs:w-100 md:h-20 md:w-120 lg:h-30 lg:w-180 xl:h-40 xl:w-240 absolute left-40% ';
const heroSubTextStyles = 'font-spaceGrotesk text-blue text-center font-bold text-xs xs:text-sm lg:text-xl xl:text-h4 w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
const talentTextStyles = 'font-semibold text-sm 2xs:text-md md:text-xl ';
const bigBlueBoxStyles = 'flex flex-col justify-between items-start w-80% md:w-46% h-110 md:h-90 ml:h-110 xl:h-116 mb-22 px-22 py-12 bg-blue ';
const bbbHeaderStyles = 'text-xl ml:text-h4 font-bold ';
const bbbSubtextStyles = 'text-md ml:text-xl font-bold ';
const bbbButtonStyles = 'flex justify-center items-center h-24 ml:h-28 w-80 bg-green text-md ml:text-xl font-bold ';

export default function LandingPage() {
  return (
    <main>
      {/* Hero image */}
      <section className={heroStyles + 'bg-tulsa-3'}>
        <div className={heroMainBlockStyles}>
          <span className={heroMainTextStyles}>
            Connecting People To Opportunity.
          </span>
        </div>
        <div className={heroSubBlockStyles + 'xs:left-52% top-55% lg:top-57% xl:top-59%'}>
          <span className={heroSubTextStyles}>
            Find Your Next Adventure
          </span>
        </div>
      </section>
      {/* About Our Talent Network */}
      <section className='flex flex-col xl:flex-row justify-evenly items-center mx-auto mt-44 xl:px-0'>
        <article className='flex flex-col items-center xl:items-start px-10% mb-40 xl:mb-0 xl:px-0 xl:w-40%'>
          <h3 className='font-bold text-ml 2xs:text-xl xs:text-h4 w-full'>About Our Talent Network</h3>
          <p className={talentTextStyles + 'mt-10'}>
            {/* eslint-disable-next-line react/no-unescaped-entities*/}
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
          <p className={talentTextStyles + 'mt-6 mb-24'}>
            It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <Link 
            to={ROUTES.signup}
            className='flex justify-center items-center font-spaceGrotesk h-28 text-md md:w-188 bg-cyan text-white sm:text-xl font-bold px-4'>
            <span>Join The Talent Network</span>
          </Link>
        </article>
        <img
          src={officeImg}
          alt="Workers in an office"
          className='xl:w-40%' 
        />
      </section>
      {/* For Companies/Jobseekers */}
      <section className='flex flex-col md:flex-row items-center justify-evenly font-spaceGrotesk text-white mt-32'>
        <div className={bigBlueBoxStyles}>
          <div>
            <h3 className={bbbHeaderStyles}>For Companies</h3>
            <p className={bbbSubtextStyles}>Find Candidates</p>
          </div>
          <Link 
            to={ROUTES.login}
            className={bbbButtonStyles}
          >
            <span>Search Now</span>
          </Link>
        </div>
        <div className={bigBlueBoxStyles}>
          <div>
            <h3 className={bbbHeaderStyles}>For Candidates</h3>
            <p className={bbbSubtextStyles}>Find Jobs</p>
          </div>
          <Link 
            to={ROUTES.careers}
            className={bbbButtonStyles}
          >
            <span>Search Now</span>
          </Link>
        </div>
      </section>
      {/* Explore Companies & Jobs Hero Image */}
      <section className={heroStyles + 'bg-explore-tulsa'}>
        <div className={heroMainBlockStyles}>
          <span className={heroMainTextStyles}>
            Explore companies & jobs in Tulsa
          </span>
        </div>
      </section>
      {/* Explore Search Form */}
      <ExploreSearch />
    </main>
  )
}
