import officeImg from '../../assets/images/tulsa-14.png';
import ExploreSearch from '../../components/ExploreSearch';

export default function LandingPage() {
  return (
    <main>
      {/* Hero image */}
      <section className='bg-tulsa-3 h-100 xs:h-110 md:h-120 lg:h-180 xl:h-230 relative bg-cover'>
        <div className='h-15 w-105 xs:h-22 xs:w-160 md:h-30 md:w-210 lg:h-45 lg:w-315 xl:h-60 xl:w-420 bg-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
          <span className='font-spaceGrotesk text-white text-center font-bold text-sm xs:text-md md:text-xl lg:text-2xl xl:text-3xl w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            Connecting People To Opportunity.
          </span>
        </div>
        <div className='bg-white h-10 w-80 xs:h-15 xs:w-80 md:h-20 md:w-120 lg:h-30 lg:w-180 xl:h-40 xl:w-240 absolute left-40% xs:left-52% top-55% lg:top-57% xl:top-59%'>
          <span className='font-spaceGrotesk text-blue text-center font-bold text-sm xs:text-base lg:text-xl xl:text-2xl w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            Find Your Next Adventure
          </span>
        </div>
      </section>
      {/* About Our Talent Network */}
      <section className='flex flex-col xl:flex-row justify-evenly items-center mx-auto mt-44 xl:px-0'>
        <article className='flex flex-col items-center xl:items-start px-10% mb-40 xl:mb-0 xl:px-0 xl:w-40%'>
          <h3 className='font-bold text-ml 2xs:text-xl xs:text-2xl w-full'>About Our Talent Network</h3>
          <p className='font-roboto font-semibold mt-10 text-base 2xs:text-md md:text-xl'>
            {/* eslint-disable-next-line react/no-unescaped-entities*/}
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
          <p className='font-roboto font-semibold mt-6 mb-24 text-base 2xs:text-md md:text-xl'>
            It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <button className='font-spaceGrotesk h-28 text-md md:w-188 bg-cyan text-white sm:text-xl font-bold px-4'>
            Join The Talent Network
          </button>
        </article>
        <img
          src={officeImg}
          alt="Workers in an office"
          className='xl:w-40%' />
      </section>
      {/* For Companies/Jobseekers */}
      <section className='flex flex-col md:flex-row items-center justify-evenly font-spaceGrotesk text-white mt-32'>
        <div className='flex flex-col justify-between items-start w-80% md:w-46% h-110 md:h-90 ml:h-110 xl:h-116 mb-22 px-22 py-12 bg-blue'>
          <div>
            <h3 className='text-xl ml:text-2xl font-bold'>For Companies</h3>
            <p className='text-md ml:text-xl font-bold'>Find Candidates</p>
          </div>
          <button className='h-24 ml:h-28 w-80 bg-green text-md ml:text-xl font-bold'>Search Now</button>
        </div>
        <div className='flex flex-col justify-between items-start w-80% md:w-46% h-110 md:h-90 ml:h-110 xl:h-116 mb-22 px-22 py-12 bg-blue'>
          <div>
            <h3 className='text-xl ml:text-2xl font-bold'>For Candidates</h3>
            <p className='text-md ml:text-xl font-bold'>Find Jobs</p>
          </div>
          <button className='h-24 ml:h-28 w-80 bg-green text-md ml:text-xl font-bold'>Search Now</button>
        </div>
      </section>
      {/* Explore Companies & Jobs Hero Image */}
      <section className='bg-explore-tulsa bg-cover h-100 xs:h-110 md:h-120 lg:h-180 xl:h-230 relative'>
        <div className='h-15 w-105 xs:h-22 xs:w-160 md:h-30 md:w-210 lg:h-45 lg:w-315 xl:h-60 xl:w-420 bg-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
          <span className='font-spaceGrotesk text-white text-center font-bold text-sm xs:text-md md:text-xl lg:text-2xl xl:text-3xl w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            Explore companies & jobs in Tulsa
          </span>
        </div>
        <div className='bg-white h-10 w-80 xs:h-15 xs:w-100 md:h-20 md:w-120 lg:h-30 lg:w-180 xl:h-40 xl:w-240 absolute left-40% xs:left-46% sm:left-55% lg:left-52% top-55% lg:top-57% xl:top-59%'>
          <span className='font-spaceGrotesk text-blue text-center font-bold text-sm xs:text-base lg:text-xl xl:text-2xl w-full  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            {'{{ total_jobs total_companies }}'}
          </span>
        </div>
      </section>
      {/* Explore Search Form */}
      <ExploreSearch />
    </main>
  )
}
