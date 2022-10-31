import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes'
import LoadingSpinner from '../../components/LoadingSpinner';
import { useGetJobs } from '../../hooks/queries/useGetJobs';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';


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
    <div className='py-48 bg-neutral-100 flex flex-col items-center '>
      { renderColorShapes() }
      <h2 className='text-h4 font-semibold font-spaceGrotesk'>Featured Opportunities</h2>
      <div className='flex mt-12'>
        {
          isLoading ?
            <LoadingSpinner />
            :
            jobs.map((career, index) => {
              const categoryString = career.category?.name.toUpperCase() || 'CATEGORY N/A';
              return(
                <Link
                  to={`${ROUTES.careers}/${career.id}`}
                  key={index}
                >
                  <div className='mx-8 outline outline-1 outline-neutral-300 rounded-xl p-12 w-[275px] h-[316px]'>
                    { renderImage(career.logo) }
                    <h5 className='font-spaceGrotesk text-lg mb-6'>{career.title}</h5>
                    <p className='font-spaceGrotesk text-royalBlue text-sm uppercase'>{categoryString}</p>
                  </div>
                </Link>
              )
            })
        }
      </div>
      <div className='text-center mt-48'>
        <Link
          to={ROUTES.careers}
          className='bg-royalBlue rounded-lg text-lg text-white py-6 px-12'>
          View all
        </Link>
      </div>
    </div>
  )
}

function renderColorShapes() {
  return(
    <div className='relative w-24 mb-8'>
      <div className='bg-indigoSquare w-12 h-12' />
      <div className='bg-cyanSquare bg-cyan-400 top-[-20px] right-[5px] absolute w-6 h-6' />
    </div>
  )
}

function renderImage(image) {
  const containerStyles = 'w-48 h-48 mb-6 ';
  const iconStyles = 'w-full h-full ';
  if( !image ) {
    return(<>
      <div className={ containerStyles + 'outline outline-1 outline-neutral-300 p-8' }>
        <CareerIcon className={iconStyles + ' fill-royalBlue object-fill'} />
      </div>
    </>)
  }
  return(
    <div className={containerStyles}>
      <img
        src={image}
        className={iconStyles}
      />
    </div>
  )
}
