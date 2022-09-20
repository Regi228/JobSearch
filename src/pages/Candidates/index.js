import { useState } from 'react';
import {  Navigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import AddEntityButton from '../../components/AddEntityButton';
import Filters from '../../features/Filters';
import ResultContainer from '../../features/ResultContainer';
import {
  candidateFilterObject,
  defaultCandidateFilterState as defaultFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';
import { prefetchCandidates, useGetCandidates } from '../../hooks/queries/useGetCandidates';
import { usePaginatedControls } from '../../hooks/usePaginatedControls';

const ENTITY = 'Candidate';
const RESULT_CONTAINER_TYPE = 'candidates';
const ITEMS_PER_PAGE = 5;

export default function Candidates() {
  // Redirect if userRole is 'candidate', candidates should not be able to see other candidates
  const { role } = AuthService.getProfile();
  if (role === 'candidate') {
    return <Navigate to='/' />
  }

  const [page, setPage] = useState(1);
  const [filterObject, setFilterObject] = useState(defaultFilterState); 

  function handleSearchChange(searchTerm) {
    setFilterObject({
      ...filterObject,
      'firstname': searchTerm
    });
    setPage(1);
  }

  const filtersArr = buildSearchFilters(filterObject);

  const { candidates, total, isLoading } = useGetCandidates({ filtersArr, count: ITEMS_PER_PAGE, page });

  const prefetchFunc = (page) => {
    prefetchCandidates({ filtersArr, count: ITEMS_PER_PAGE, page });
  }

  const { PaginatedControls } = usePaginatedControls({ total, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  async function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setPage(1);
  }

  return (
    <section className='mr-20'>
      <div className='flex justify-between items-center my-16'>
        <DashboardHeader headerText='Candidates' />
        <AddEntityButton 
          entity={ ENTITY }
          route={ROUTES.addUser}
        />
      </div>
      <Filters 
        handleFilterChange={handleFilterChange}
        defaultFilterObject={candidateFilterObject}
        filterObject={filterObject}
        searchTerm={filterObject.firstname}
        setSearchTerm={handleSearchChange}
        marginBottom='10'
      />
      <ResultContainer
        results={candidates}
        loading={isLoading}
        type={ RESULT_CONTAINER_TYPE }
      />
      <PaginatedControls />
    </section>
  )
}