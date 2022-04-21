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

const defaultFilterState = {
  title: '',
  status: 'Active'
};
// Create rest of default filter state based on filterObject
Object.keys(jobFilterObject).forEach(key => {
  defaultFilterState[key] = jobFilterObject[key][0];
});

export default function ExploreSearch() {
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
      console.log('searchFilters', searchFilters);
      const jobsFromAPI = await getJobs(searchFilters);
      setDataObj({
        jobs: jobsFromAPI,
        companies: []
      });

    } else {
      const companiesFromAPI = await getCompanies(filterObject.title);
      setDataObj({
        jobs: [],
        companies: companiesFromAPI
      });
    }
  }, [activeTab, dataObj.loading]);

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setFilterObject({
      ...filterObject,
      title: searchTerm
    })
    setDataObj({ ...dataObj, loading: true });
    debounceSearchTermFunction( searchTerm );
  }

  /* Debounce functions will wait until user stops typing to send API call */
  const debounceSearchTermFunction = useCallback(
    debounce( handleDebounce, 300 ),
    [activeTab]
  );

  async function handleDebounce( searchTerm ) {
    if ( activeTab === 'jobs' ) {
      const searchFilters = buildSearchFilters({...filterObject, title: searchTerm});
      const jobsFromAPI = await getJobs( searchFilters );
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
  
  const dataProp = { jobs: dataObj.jobs, companies: dataObj.companies } // Object without 'loading' property to pass into TabbedResultContainer
  return (
    <div className='flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-340 mx-auto -mt-16 relative '>
      <SearchBar 
        searchTerm={filterObject.title}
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

function buildSearchFilters(filterObject) {
  const searchFilters = [];
  Object.keys(filterObject).forEach(key => {
    if ( filterObject[key] !== 'Any' ) {
      let filterKey = key.toLowerCase();
      if ( key === 'remote' ) {
        filterKey = 'onSite';
      }
      searchFilters.push({
        key: filterKey,
        value: filterObject[key],
      });
    }
  });
  return searchFilters
}