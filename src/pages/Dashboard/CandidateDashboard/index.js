import Stats from '../../../features/Stats';
import { useState } from 'react';
import Filters from '../../../features/Filters';
import TabContainer from '../../../components/TabContainer';
import ResultContainer from '../../../features/ResultContainer';
import Home from '../../../assets/icons/home.svg';
import { useGetJobs, prefetchJobs } from '../../../hooks/queries/useGetJobs';
import { useGetCompanies, prefetchCompanies } from '../../../hooks/queries/useGetCompanies';
import { usePaginatedControls } from '../../../hooks/usePaginatedControls';
import {
  jobFilterObject,
  defaultJobFilterState as defaultFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');
const ITEMS_PER_PAGE = 5;

export default function CandidateDashboard() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const [activeTab, setActiveTab] = useActiveTabState('jobs');
  const [filterObject, setFilterObject] = useState(defaultFilterState);
  const [page, setPage] = useState(1);

  const filtersArr = buildSearchFilters(filterObject);

  const { jobs, total: totalJobs, isLoading: isLoadingJobs} = useGetJobs({ filtersArr, count: ITEMS_PER_PAGE, page, enabled: activeTab === 'jobs' });
  const { companies, total: totalCompanies, isLoadingCompanies} = useGetCompanies({ filterKey: 'name', filterValue: filterObject.title, count: ITEMS_PER_PAGE, page, enabled: activeTab === 'companies' });

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setFilterObject({
      ...filterObject,
      title: searchTerm
    })
    setPage(1);
  }

  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setPage(1);
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    setPage(1);
  }

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-royalBlue ';
  const h2Styles = headerStyles + 'mb-16';

  // active tab dependent variables
  const isJobsTab = activeTab === 'jobs';
  const filterTemplate = isJobsTab ? jobFilterObject : {};
  const activeResults = isJobsTab ? jobs : companies;
  const totalResults = isJobsTab ? totalJobs : totalCompanies;
  const isLoading = isJobsTab ? isLoadingJobs : isLoadingCompanies;
  const prefetchFunc = (page) => {
    if ( isJobsTab ) {
      prefetchJobs({ filtersArr, count: ITEMS_PER_PAGE, page });
    } else {
      prefetchCompanies({ filterKey: 'name', filterValue: filterObject.title, count: ITEMS_PER_PAGE, page });
    }
  }

  const { PaginatedControls } = usePaginatedControls({ total: totalResults, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  return (
    <>
      <div className='flex items-center justify-start mb-12'>
        <img
          src={Home}
          alt='Home Icon'
        />
        <h1 className='ml-8 text-royalBlue text-lg vw-1280:text-[32px] font-spaceGrotesk'>My Dashboard</h1>
      </div>
      <Stats headerStyles={headerStyles} />
      <h2 className={h2Styles}>Recommended for you</h2>
      <div className={containerStyles}>
        <div className='w-full mb-10'>
          <TabContainer
            tabChoices={['jobs', 'companies']}
            activeTab={activeTab}
            setActiveTab={handleTabChange}
          />
          {/* Filters */}
          <Filters
            handleFilterChange={handleFilterChange}
            marginBottom='10'
            defaultFilterObject={filterTemplate}
            filterObject={filterObject}
            searchTerm={filterObject.title}
            setSearchTerm={handleSearchChange}
          />
        </div>
        {/* Search Results */}
        <ResultContainer
          key={activeResults}
          results={activeResults}
          type={activeTab}
          loading={isLoading} />
        <PaginatedControls />
      </div>
    </>
  )
}
