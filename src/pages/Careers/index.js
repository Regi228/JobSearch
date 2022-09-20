import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../features/Filters';
import ResultContainer from '../../features/ResultContainer';
import { prefetchJobs, useGetJobs } from '../../hooks/queries/useGetJobs';
import { usePaginatedControls } from '../../hooks/usePaginatedControls';

import { 
  jobFilterObject,
  defaultJobFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';

const RESULT_CONTAINER_TYPE = 'job';
const ITEMS_PER_PAGE = 5;

export default function Careers() {
  // Get location state and add any existing filters to the initial filter state
  const { state } = useLocation();
  const initialState = state && Object.keys(state).length > 0 ? { ...defaultJobFilterState, ...state} : defaultJobFilterState;
  // State
  const [page, setPage] = useState(1);
  const [filterObject, setFilterObject] = useState(initialState);
  
  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setFilterObject({
      ...filterObject,
      title: searchTerm
    })
    setPage(1);
  }

  const filtersArr = buildSearchFilters(filterObject)

  const { jobs, total, isLoading }= useGetJobs({ filtersArr, count: ITEMS_PER_PAGE, page});

  const prefetchFunc = (page) => {
    prefetchJobs({ filtersArr, count: ITEMS_PER_PAGE, page })
  }

  const { PaginatedControls } = usePaginatedControls({ total, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setPage(1);
  }

  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Careers' />
      <Filters 
        handleFilterChange={handleFilterChange}
        defaultFilterObject={jobFilterObject}
        filterObject={filterObject}
        searchTerm={filterObject.title}
        setSearchTerm={handleSearchChange}
        marginBottom='10'
      />
      <ResultContainer
        results={jobs}
        loading={isLoading}
        type={ RESULT_CONTAINER_TYPE }
      />
      <PaginatedControls />
    </section>
  )
}