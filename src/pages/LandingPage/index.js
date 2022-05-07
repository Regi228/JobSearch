import officeImg from './assets/tulsa-14.webp';
import ExploreSearch from '../../components/ExploreSearch';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import { MdLocationOn } from 'react-icons/md';

// Styles
const heroStyles = 'relative flex flex-col items-center h-100 vw-480:h-110 vw-768:h-120 vw-1024:h-180 vw-1280:h-280 relative -mt-18 z-10 bg-cover bg-center bg-explore-tulsa ';
const heroMainBlockStyles = 'h-15 w-105 vw-480:h-22 vw-480:w-160 vw-768:h-30 vw-768:w-210 vw-1024:h-45 vw-1024:w-315 vw-1280:h-60 vw-1280:w-420 bg-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
const heroMainTextStyles = 'font-spaceGrotesk text-white text-center font-bold text-xs vw-480:text-md vw-768:text-xl vw-1024:text-h4 vw-1280:text-h1 w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
const talentTextStyles = 'font-semibold text-sm vw-400:text-md vw-768:text-xl ';
const bigBlueBoxStyles = 'flex flex-col justify-between items-start w-80% vw-768:w-46% h-110 vw-768:h-90 vw-900:h-110 vw-1280:h-116 mb-22 px-22 py-12 bg-royalBlue ';
const bbbHeaderStyles = 'text-xl vw-900:text-h4 font-bold ';
const bbbSubtextStyles = 'text-md vw-900:text-xl font-bold ';
const bbbButtonStyles = 'flex justify-center items-center h-24 vw-900:h-28 w-80 bg-green text-md vw-900:text-xl font-bold ';

export default function LandingPage() {
  return (
    <main className='bg-white'>
      {/* Hero */}
      <section className={heroStyles}>
        {/* Fancy Schmancy Colorful Shapes */}
        {/* <div className='absolute top-0 left-5% h-44 w-80'>
          <div className='bg-orangeCircle absolute -top-22 left-0 w-50 h-50 rounded-full' />
          <div className='bg-blueSquare absolute bottom-0 right-0 w-16 h-16' />
        </div>
        <div className='absolute bottom-0 left-5% h-44 w-80'>
          <div className='bg-orangeCircle absolute -top-22 left-0 w-50 h-50 rounded-full' />
          <div className='bg-blueSquare absolute bottom-0 right-0 w-16 h-16' />
        </div> */}
        {/* Header */}
        <div className=' mt-60 flex flex-col items-center'>
          <div className='flex items-center'>
            <MdLocationOn className='fill-white h-11 w-10 mr-1' />
            <span className='text-white text-lg tracking-wide'>Tulsa, OK</span>
          </div>
          <p className='text-white font-spaceGrotesk font-semibold text-[72px]'>{'Find a Career You\'ll Love'}</p>
          <Link
            to={ROUTES.signup}
            className='flex items-center justify-center h-24 bg-buttonLightBlue mt-8 px-16 rounded-lg'
          >
            <span className='text-white text-ml'>Join the InTulsa Talent Network</span>
          </Link>
        </div>
        {/* Explore Search Form */}
        <ExploreSearch />
      </section>
      {/* About Our Talent Network */}
      <section className='flex flex-col vw-1280:flex-row justify-evenly items-center mx-auto mt-44 vw-1280:px-0'>
        <article className='flex flex-col items-center vw-1280:items-start px-10% mb-40 vw-1280:mb-0 vw-1280:px-0 vw-1280:w-40%'>
          <h3 className='font-bold text-ml vw-400:text-xl vw-480:text-h4 w-full'>About Our Talent Network</h3>
          <p className={talentTextStyles + 'mt-10'}>
            {/* eslint-disable-next-line react/no-unescaped-entities*/}
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
          <p className={talentTextStyles + 'mt-6 mb-24'}>
            It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <Link 
            to={ROUTES.signup}
            className='flex justify-center items-center font-spaceGrotesk h-28 text-md vw-768:w-188 bg-cyan text-white vw-640:text-xl font-bold px-4'>
            <span>Join The Talent Network</span>
          </Link>
        </article>
        <img
          src={officeImg}
          alt="Workers in an office"
          className='vw-1280:w-40%' 
        />
      </section>
      {/* For Companies/Jobseekers */}
      <section className='flex flex-col vw-768:flex-row items-center justify-evenly font-spaceGrotesk text-white mt-32'>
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
    </main>
  )
}
