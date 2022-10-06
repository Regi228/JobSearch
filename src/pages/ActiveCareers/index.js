import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { useLocation } from 'react-router-dom';
import SearchBar from '../../components/SearchBar';
import Filters from '../../features/Filters';
import ResultContainer from '../../features/ResultContainer';
import { prefetchJobs, useGetJobs } from '../../hooks/queries/useGetJobs';
import { usePaginatedControls } from '../../hooks/usePaginatedControls';
import {
  jobFilterObject,
  defaultJobFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';

const PLACE_HOLDER = 'Search Active Careers...';
const RESULT_CONTAINER_TYPE = 'job';
const ITEMS_PER_PAGE = 5;

export default function ActiveCareers() {
  // Get location state and add any existing filters to the initial filter state
  const { state } = useLocation();
  const initialState = (state && Object.keys(state).length > 0) ? { ...defaultJobFilterState, ...state} : defaultJobFilterState;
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
    <section>
      <PageHeader headerText='Active Careers' />
      <div className='flex mt-16'>
        <SearchBar
          handleSearchChange={handleSearchChange}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
      </div>
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject}
        defaultFilterObject={jobFilterObject} />
      <ResultContainer
        results={jobs}
        loading={isLoading}
        type={ RESULT_CONTAINER_TYPE }
        active={true}
      />
      <PaginatedControls />
    </section>
  )
}
