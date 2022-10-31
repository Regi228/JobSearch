import LoadingSpinner from '../../components/LoadingSpinner';
import { useGetCompanies } from '../../hooks/queries/useGetCompanies';

const ITEMS_PER_PAGE = 4;

export default function FeaturedCompanies() {

  const filtersArr = [
    {
      key: 'status',
      value: 'active'
    }
  ];

  const { companies, isLoading }= useGetCompanies({ filtersArr, count: ITEMS_PER_PAGE});

  return(
    <div className='py-24 bg-neutral-100'>
      { renderColorShapes() }
      <h2 className='text-lg font-semibold font-spaceGrotesk'>InTulsa Featured Companies</h2>
      <div>
        {
          isLoading ?
            <LoadingSpinner />
            :
            companies.map((company, index) =>
              <div key={index}>{company.name}</div>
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
