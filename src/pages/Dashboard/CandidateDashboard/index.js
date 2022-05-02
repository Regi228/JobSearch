import Stats from '../../../components/Stats';
import { useEffect, useState, useCallback } from 'react';
import debounce from 'lodash/debounce';
import Filters from '../../../components/Filters';
import SearchBar from '../../../components/SearchBar';
import TabContainer from '../../../components/TabContainer';
import ResultContainer from '../../../components/ResultContainer';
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
        jobs: jobsFromAPI || [],
        companies: [],
        loading: false
      });
    } else {
      const companiesFromAPI = await getCompanies( searchTerm );
      return setDataObj({
        jobs: [],
        companies: companiesFromAPI || [],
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
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';
  const h2Styles = headerStyles + 'mb-16';

  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={h2Styles}>Recommended for you</h2>
      <div className={containerStyles}>
        <div className='w-full mb-10'>
          <TabContainer
            tabChoices={['jobs', 'companies']}
            activeTab={activeTab}
            setActiveTab={handleTabChange}
          />
          <SearchBar 
            searchTerm={filterObject.title}
            setSearchTerm={handleSearchChange}
            placeholder={`Search for ${activeTab}...`}
            marginBottom='14' />
          {/* Filters */}
          { renderFilters( activeTab, handleFilterChange ) }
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

function renderFilters( activeTab, handleFilterChange ) {
  if ( activeTab === 'jobs' ) {
    return (
      <Filters 
        filterObject={jobFilterObject}
        handleFilterChange={handleFilterChange}
        marginBottom='10'
      />
    )
  } else {
    return null;
  }
}