import { useEffect, useState, useCallback } from 'react';
import debounce from 'lodash/debounce';
import SearchBar from '../SearchBar';
import Filters from '../Filters';
import { getCompanies, getJobs } from '../../services/API';
import TabbedResultContainer from '../TabbedResultContainer';
import { jobFilterObject } from '../../utils/filterObjects';
import useLocationChange, { clearPersistedState } from '../../hooks/useLocationChange';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('landing-page-active-tab');

export default function ExploreSearch() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const [activeTab, setActiveTab] = useActiveTabState('jobs');
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    loading: true,
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Request new results on initial load and when tab changes
  useEffect(async () => {
    if ( activeTab === 'jobs' ) {
      const jobsFromAPI = await getJobs(searchTerm);
      setDataObj({
        jobs: jobsFromAPI,
        companies: []
      });
    } else {
      const companiesFromAPI = await getCompanies(searchTerm);
      setDataObj({
        jobs: [],
        companies: companiesFromAPI
      });
    }
  }, [activeTab]);

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setSearchTerm( searchTerm );
    setDataObj({ ...dataObj, loading: true });
    debounceSearchTermFunction( searchTerm );
  }

  /* Debounce functions will wait until user stops typing to send API call */
  const debounceSearchTermFunction = useCallback(
    debounce( handleDebounce, 300 ),
    [activeTab]
  );

  async function handleDebounce( searchTerm ) {
    // TODO: API: Candidates if role === 'company' || 'coordinator'
    if ( activeTab === 'jobs' ) {
      const jobsFromAPI = await getJobs( searchTerm );
      return setDataObj({
        jobs: jobsFromAPI,
        companies: [],
        loading: false
      });
    } else {
      const companiesFromAPI = await getCompanies( searchTerm );
      return setDataObj({
        jobs: [],
        companies: companiesFromAPI,
        loading: false
      });
    }
  }

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setDataObj({...dataObj, jobs: dataObj.jobs});
    } else {
      const filteredJobs = dataObj.jobs.filter(job => job[filterType].includes(choice));
      setDataObj({...dataObj, jobs: filteredJobs});
    }
  }

  function handleTabChange(tab) {
    console.log(tab);
    setActiveTab(tab);
    setDataObj({ ...dataObj, loading: true });
  }
  
  const dataProp = { jobs: dataObj.jobs, companies: dataObj.companies } // Object without 'loading' property to pass into TabbedResultContainer
  return (
    <div className='flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-340 mx-auto -mt-16 relative -z-10 '>
      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={handleSearchChange}
        marginBottom='30' />
      {/* Filters */}
      { renderFilters(activeTab, handleFilterChange) }
      {/* Search Results */}
      <TabbedResultContainer 
        dataObj={dataProp}
        loading={dataObj.loading}
        activeTab={activeTab}
        setActiveTab={handleTabChange} />
    </div>
  )
}

function renderFilters(activeTab, handleFilterChange) {
  if ( activeTab !== 'jobs' ) {
    return null;
  }
  return (
    <Filters 
      handleFilterChange={handleFilterChange}
      filterObject={jobFilterObject} />
  )
}