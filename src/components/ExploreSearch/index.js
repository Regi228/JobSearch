// TODO: imnport useEffect for exporeApi

export default function ExploreSearch() {
  // TODO: implement useEffect to grab initial results
  
  return (
    <section className='bg-explore-tulsa h-230 relative'>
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
  )
}
