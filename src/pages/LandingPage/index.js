import officeImg from '../../assets/images/tulsa-14.png';
import ExploreSearch from '../../components/ExploreSearch';

export default function LandingPage() {
  return (
    <main>
      {/* Hero image */}
      <section className='bg-tulsa-3 h-230 relative'>
        <div className='h-60 w-420 bg-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
          <span className='font-spaceGrotesk text-white text-center font-bold text-3xl w-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            Connecting People To Opportunity.
          </span>
        </div>
        <div className='bg-white h-40 w-240 absolute left-52% top-59%'>
          <span className='font-spaceGrotesk text-blue text-center font-bold text-2xl w-240 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            Find Your Next Adventure
          </span>
        </div>
      </section>
      {/* About Our Talent Network */}
      <section className='flex justify-between items-center w-660 mx-auto mt-44'>
        <article className='w-346'>
          <h3 className='font-bold text-2xl'>About Our Talent Network</h3>
          <p className='font-roboto font-semibold mt-10 text-xl'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
          <p className='font-roboto font-semibold mt-6 mb-24 text-xl'>
            It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <button className='font-spaceGrotesk h-28 w-188 bg-cyan text-white text-xl font-bold'>
            Join The Talent Network
          </button>
        </article>
        <img src={officeImg} alt="Workers in an office" />
      </section>
      {/* For Companies/Jobseekers */}
      <section className='flex justify-evenly font-spaceGrotesk text-white mt-32 mb-22'>
        <div className='flex flex-col justify-between items-start w-320 h-116 px-22 py-12 bg-blue'>
          <div>
            <h3 className='text-2xl font-bold'>For Companies</h3>
            <p className='text-xl font-bold'>Find Candidates</p>
          </div>
          <button className='h-28 w-80 bg-green text-xl font-bold'>Seach Now</button>
        </div>
        <div className='flex flex-col justify-between items-start w-320 h-116 px-22 py-12 bg-blue'>
          <div>
            <h3 className='text-2xl font-bold'>For Candidates</h3>
            <p className='text-xl font-bold'>Find Jobs</p>
          </div>
          <button className='h-28 w-80 bg-green text-xl font-bold'>Seach Now</button>
        </div>
      </section>
      {/* Explore Companies & Jobs Hero Image */}
      <section className='bg-explore-tulsa bg-cover h-230 relative'>
        <div className='h-60 w-420 bg-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
          <span className='font-spaceGrotesk text-white text-center font-bold text-3xl w-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            Explore companies & jobs in Tulsa
          </span>
        </div>
        <div className='bg-white h-40 w-240 absolute left-52% top-59%'>
          <span className='font-spaceGrotesk text-blue text-center font-bold text-2xl w-240 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
            {'{{ total_jobs total_companies }}'}
          </span>
        </div>
      </section>
      {/* Explore Search Form */}
      <ExploreSearch />
    </main>
  )
}
