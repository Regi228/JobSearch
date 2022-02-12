import officeImg from '../../assets/images/tulsa-14.png';

export default function LandingPage() {
  return (
    <main>
      {/* Hero image */}
      <section className='bg-tulsa-3 h-115 relative'>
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
          <p className='font-semibold mt-10 text-xl'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
          <p className='font-semibold mt-6 mb-24 text-xl'>
            It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
          <button className='font-spaceGrotesk h-28 w-188 bg-cyan text-white text-xl font-bold'>
            Join The Talent Network
          </button>
        </article>
        <img src={officeImg} alt="Workers in an office" />
      </section>
    </main>
  )
}
