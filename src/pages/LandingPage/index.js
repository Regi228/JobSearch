import { Link } from 'react-router-dom';
import ExploreSearch from '../../components/ExploreSearch';
import ExploreSearchMobile from '../../components/ExploreSearch';
import ExpertiseLinks from '../../components/ExpertiseLinks';
import FeaturedJobs from '../../components/FeaturedJobs';
import FeaturedCompanies from '../../components/FeaturedCompanies';
import ColorShapes from '../../components/ColorShapes';
import * as ROUTES from '../../routes';
import { MdLocationOn } from 'react-icons/md';
import { useGetLandingPageStats } from '../../hooks/queries/useGetLandingPageStats';
import useWindowDimensions from '../../hooks/windowDimensions';

// Styles
const heroStyles = 'relative flex flex-col items-center h-screen vw-480:h-110 vw-768:h-120 vw-1024:h-180 vw-1280:h-280 relative -mt-18 z-10 bg-cover bg-center bg-explore-tulsa ';

export default function LandingPage() {
  const { width } = useWindowDimensions();

  let linkStyle = 'flex items-center justify-center h-24 bg-buttonLightBlue mt-12 px-16 rounded-lg';
  let linkStyleMobile = 'flex items-center justify-center h-24 bg-buttonLightBlue mt-44 px-16 rounded-lg';

  return (
    <main className='bg-white'>
      {/* Hero */}
      <section className={heroStyles}>
        {/* Header */}
        <div className=' mt-60 flex flex-col items-center'>
          { renderLocation() }
          <p className='text-white font-spaceGrotesk font-semibold text-[52px] vw-990:text-[72px] text-center'>{'Find a Career You\'ll Love'}</p>
          { renderColorShapes() }
          <Link
            to={ROUTES.signup}
            className={width >= 990 ? linkStyle : linkStyleMobile}
          >
            <span className='text-white text-ml'>Join the InTulsa Talent Network</span>
          </Link>
        </div>
        { renderSearch() }
      </section>
      {/* Browse Opportunities by Expertise */}
      <ExpertiseLinks />
      {/* Featured Jobs */}
      <FeaturedJobs />
      {/* Featured Companies */}
      <FeaturedCompanies />
      {/* Join Hero and call-to-action */}
      <section className='relative h-300 bg-join-hero bg-cover bg-center'>
        <div className='absolute -bottom-100 flex justify-center w-full px-40'>
          <div className='h-240 w-230 px-24 mr-18 flex flex-col rounded-3xl bg-royalBlue'>
            <h1 className='mt-22 text-h1 font-spaceGrotesk font-semibold text-softWhite'>
              Join the InTulsa Talent Network
            </h1>
            <p className='text-ml text-softWhite mt-18'>
              Build your profile with the type of opportunity you want to attract and next exclusively with our network. Receive email alerts that make you first to know about relevant new opportunities, based on your preferences.
            </p>
            <Link
              to={ROUTES.signup}
              className='flex items-center justify-center h-28 w-112 bg-buttonLightBlue mt-22 px-18 rounded-lg'
            >
              <span className='text-softWhite text-ml'>Create an account</span>
            </Link>
          </div>
          <div className='w-210 mt-150 ml-18'>
            <h6 className='text-h6 font-spaceGrotesk font-semibold text-slateGray'>Get Connected in Tulsa</h6>
            <p className='text-slateGray text-ml mt-10 font-light leading-[3.6rem]'>By signing up, you will be able to connect and support you with top companies ready to help you take the next step in your career in Tulsa.</p>
          </div>
        </div>
      </section>
      <section className='mt-150 h-360 bg-tulsa-hero bg-cover bg-center'>
        <div className='relative w-240 max-w-240 h-full bg-orangeHeroOverlay/90 pl-40 pr-30 pt-56 '>
          <p className='text-white font-spaceGrotesk font-semibold text-[7.2rem] leading-tight'>Business is Booming.</p>
          <p className='text-white font-spaceGrotesk font-semibold text-[7.2rem] leading-tight'>Tulsa is Booming.</p>
          <p className='text-white text-ml leading-loose mt-16'>One of the fastest-growing innovation hubs in the country, Tulsa has the industry and culture to support a booming metropolis while maintaining small-town charm and a low cost of living.</p>
          <a
            href={ROUTES.lifeInTulsa}
            target='_blank'
            rel='noreferrer'
            className='flex items-center justify-center h-28 w-112 bg-white mt-22 px-18 rounded-lg'
          >
            <span className='text-orangeHeroOverlay tracking-wide'>Learn More About Tulsa</span>
          </a>
          {/* Shapes */}
          <div className='absolute bottom-36 -right-18 h-40 w-40 bg-blueSquare2/95' />
          <div className='absolute bottom-80 -right-72 h-36 w-36 bg-blueSquare/95' />
        </div>
      </section>
    </main>
  )
}

function renderSearch() {
  const { width } = useWindowDimensions();
  const { totalCompaniesCount, totalJobsCount, isLoading } = useGetLandingPageStats({});

  if( width <= 990 ) {
    return (<>
      <ExploreSearchMobile
        totalJobs={totalJobsCount}
        totalCompanies={totalCompaniesCount}
        loading={isLoading}
      />
    </>)
  }
  return (
    <ExploreSearch
      totalJobs={totalJobsCount}
      totalCompanies={totalCompaniesCount}
      loading={isLoading}
    />
  )
}

function renderLocation() {
  const { width } = useWindowDimensions();

  if( width >= 990 ) {
    return (
      <div className='flex items-center'>
        <MdLocationOn className='fill-white h-11 w-10 mr-1' />
        <span className='text-white text-lg tracking-wide'>Tulsa, OK</span>
      </div>
    )
  }
}

function renderColorShapes()  {
  const { width } = useWindowDimensions();

  if( width < 990 ) {
    return (
      <div className='w-full'>
        <ColorShapes />
      </div>
    )
  }
}
