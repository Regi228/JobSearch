import PropTypes from 'prop-types';
import { useState } from 'react';
import CareerCard from '../../features/ResultCard/CareerCard';
import { prefetchJobs, useGetJobs } from '../../hooks/queries/useGetJobs';
import LoadingSpinner from '../../components/LoadingSpinner';
const ITEMS_PER_PAGE = 5;
import { usePaginatedControls } from '../../hooks/usePaginatedControls';


function filterTemplate(companyId) {
  return [
    {
      'key': 'status',
      'value': ['Active']
    },
    {
      'key': 'companyId',
      'value': companyId
    }
  ]
}

// TODO: This component should ideally only need to take in a company ID and a career ID (to ensure we don't get back the career we're already listing)
export default function OtherCareers({ companyData }) {

  const [page, setPage] =
  useState(1);

  const filtersArr = filterTemplate(companyData.id);

  const { jobs, total, isLoading }= useGetJobs({ filtersArr, count: ITEMS_PER_PAGE, page});

  const prefetchFunc = (page) => {
    prefetchJobs({ filtersArr, count: ITEMS_PER_PAGE, page })
  }

  const { PaginatedControls } = usePaginatedControls({ total, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  const companyName = companyData.name || '{companyName}';

  if(isLoading) {
    return (<LoadingSpinner />);
  }
  console.log(jobs);

  return (<>
    <div className='mt-24'>
      <h4 className='text-h4 font-spaceGrotesk text-charcoal font-semibold mb-xxl-2'>{total} Other Careers open at {companyName}</h4>
      {
        jobs.map((career, index) => {
          console.log(career);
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
  companyData: PropTypes.object.isRequired,
}
