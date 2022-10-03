import PropTypes from 'prop-types';
import { useState } from 'react';
import CareerCard from '../../features/ResultCard/CareerCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { prefetchJobs, useGetJobs } from '../../hooks/queries/useGetJobs';
const ITEMS_PER_PAGE = 5;
import { usePaginatedControls } from '../../hooks/usePaginatedControls';

function filterTemplate(companyId) {
  return [
    {
      'key': 'status',
      'value': ['Open']
    },
    {
      'key': 'companyId',
      'value': companyId
    }
  ]
}

export default function OtherCareers({ careerData }) {
  const [page, setPage] =
  useState(1);

  console.log(careerData.id);
  const filtersArr = filterTemplate(careerData.id);

  const { jobs, total, isLoading }= useGetJobs({ filtersArr, count: ITEMS_PER_PAGE, page});

  const prefetchFunc = (page) => {
    prefetchJobs({ filtersArr, count: ITEMS_PER_PAGE, page })
  }

  const { PaginatedControls } = usePaginatedControls({ total, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  if(isLoading) {
    return (<LoadingSpinner />);
  }


  return (<>
    <div className='mt-24'>
      <h4 className='text-h4 font-spaceGrotesk text-charcoal font-semibold mb-xxl-2'>{total} Other Careers open at {careerData.clientCorporation}</h4>
      {
        jobs.map((career, index) => {
          return <CareerCard
            key={index}
            data={career}
          />
        })
      }
    </div>
    <PaginatedControls />
  </>)
}

OtherCareers.propTypes = {
  careerData: PropTypes.object.isRequired,
}
