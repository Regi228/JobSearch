import Stats from '../../../features/Stats';
import { useEffect, useState } from 'react';
import Filters from '../../../features/Filters';
import TabContainer from '../../../components/TabContainer';
import ResultContainer from '../../../features/ResultContainer';
import Home from '../../../assets/icons/home.svg';
import { getCompanies, getJobs } from '../../../services/API';
import {
  jobFilterObject,
  defaultJobFilterState as defaultFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');

export default function CandidateDashboard() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const [activeTab, setActiveTab] = useActiveTabState('jobs');
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    loading: true,
  });
  const [filterObject, setFilterObject] = useState(defaultFilterState);

  // Request new results on initial load and when tab changes
  useEffect(async () => {
    if ( activeTab === 'jobs' ) {
      const searchFilters = buildSearchFilters(filterObject);
      const jobsFromAPI = await getJobs(searchFilters);
      setDataObj({
        jobs: jobsFromAPI || [],
        companies: [],
        loading: false,
      });
    } else {
      const companiesFromAPI = await getCompanies(filterObject.title);
      setDataObj({
        jobs: [],
        companies: companiesFromAPI || [],
        loading: false,
      });
    }
  }, [activeTab, dataObj.loading]);

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setFilterObject({
      ...filterObject,
      title: searchTerm
    })
  }

  function handleSearchClick() {
    setDataObj({ ...dataObj, loading: true });
  }

  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setDataObj({ ...dataObj, loading: true });
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    setDataObj({ ...dataObj, loading: true });
  }

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-royalBlue ';
  const h2Styles = headerStyles + 'mb-16';
  let filterTemplate = {};
  if ( activeTab === 'jobs' ) {
    filterTemplate = jobFilterObject;
  }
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
            handleSearchClick={handleSearchClick}
          />
        </div>
        {/* Search Results */}
        <ResultContainer
          key={dataObj}
          results={dataObj[activeTab]}
          type={activeTab}
          loading={dataObj.loading} />
      </div>
    </>
  )
}
