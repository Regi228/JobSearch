import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import ResultsHeader from '../../components/ResultsHeader';
import { useLocation } from 'react-router-dom';
import FilterSearch from '../../components/FilterSearch';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import ResultContainer from '../../features/ResultContainer';
import { prefetchJobs, useGetJobs } from '../../hooks/queries/useGetJobs';
import { usePaginatedControls } from '../../hooks/usePaginatedControls';
import {
  defaultJobFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';

const PLACE_HOLDER = 'Search active job title';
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

  return (
    <section>
      <PageHeader
        headerText='Active Careers'
        IconComponent={CareerIcon}
        classOverride='h-18 w-18'
        backButton
      />
      <FilterSearch
        searchTerm={filterObject.title}
        setSearchTerm={handleSearchChange}
        placeholder={PLACE_HOLDER}
        additionalClasses='w-180'
      />
      <ResultsHeader
        total={total}
        loading={isLoading}
        resultType={RESULT_CONTAINER_TYPE}
      />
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
