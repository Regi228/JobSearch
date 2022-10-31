import LoadingSpinner from '../../components/LoadingSpinner';
import { useGetJobs } from '../../hooks/queries/useGetJobs';


const ITEMS_PER_PAGE = 4;

export default function FeaturedJobs() {

  const filtersArr = [
    {
      key: 'featured',
      value: true
    }
  ];

  const { jobs, isLoading }= useGetJobs({ filtersArr, count: ITEMS_PER_PAGE});


  return(
    <div className='py-24 bg-neutral-100'>
      { renderColorShapes() }
      <h2 className='text-lg font-semibold font-spaceGrotesk'>Featured Opportunities</h2>
      <div>
        {
          isLoading ?
            <LoadingSpinner />
            :
            jobs.map((career, index) =>
              <div key={index}>{career.title}</div>
            )
        }
      </div>
    </div>
  )
}

function renderColorShapes() {
  return(
    <div className='relative w-full'>
      <div className='bg-blueSquare bg-amber-400 absolute bottom-[-72px] right-[72px] w-12 h-12' />
      <div className='bg-blueSquare bg-pink-500 absolute bottom-[-32px] right-[50px] w-6 h-6' />
    </div>
  )
}
