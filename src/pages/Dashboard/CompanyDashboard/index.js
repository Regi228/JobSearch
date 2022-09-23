import { useState } from 'react';
import Filters from '../../../features/Filters';
import ResultContainer from '../../../features/ResultContainer';
import AssistanceCard from './AssistanceCard';
import Gauge from '../../../assets/icons/gauge.svg';
import AuthService from '../../../services/auth';
import {
  candidateFilterObject,
  defaultCandidateFilterState as defaultFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
import { useGetCandidates, prefetchCandidates } from '../../../hooks/queries/useGetCandidates';
import { usePaginatedControls } from '../../../hooks/usePaginatedControls'; 
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';

const ITEMS_PER_PAGE = 5;

export default function CompanyDashboard() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const [filterObject, setFilterObject] = useState(defaultFilterState);
  const [page, setPage] = useState(1);

  const filtersArr = buildSearchFilters(filterObject);

  const { candidates, total, isLoading } = useGetCandidates({ filtersArr, count: ITEMS_PER_PAGE, page });

  async function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setPage(1);
  }

  function handleSearchChange(searchTerm) {
    setFilterObject({
      ...filterObject,
      'firstname': searchTerm
    });
  }

  const prefetchFunc = (page) => {
    prefetchCandidates({ filtersArr, count: ITEMS_PER_PAGE, page });
  }

  const { PaginatedControls } = usePaginatedControls({ total, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-royalBlue ';
  const profile = AuthService.getProfile();

  return (
    <>
      <div className='flex items-center justify-start mb-12'>
        <img
          src={Gauge}
          alt='Gauge Icon'
        />
        <h1 className='ml-8 text-royalBlue text-lg vw-1280:text-[32px] font-spaceGrotesk'>{ profile.firstname } Dashboard</h1>
      </div>
      <AssistanceCard />
      <h2 className={headerStyles + 'mb-12'}>Search</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <div className='w-full mb-10'>
          <Filters
            handleFilterChange={handleFilterChange}
            marginBottom='16'
            defaultFilterObject={candidateFilterObject}
            searchTerm={filterObject.title}
            setSearchTerm={handleSearchChange}
          />
        </div>
        {/* Search Results */}
        <div className={containerStyles}>
          <ResultContainer
            key={candidates}
            results={candidates}
            type='candidate'
            loading={isLoading}
          />
          <PaginatedControls />
        </div>
      </div>
    </>
  )
}
