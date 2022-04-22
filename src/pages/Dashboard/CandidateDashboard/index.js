import Stats from '../../../components/Stats';
import { useEffect, useState, useCallback } from 'react';
import debounce from 'lodash/debounce';
import Filters from '../../../components/Filters';
import SearchBar from '../../../components/SearchBar';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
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
      console.log(filterObject);
      const searchFilters = buildSearchFilters(filterObject);
      console.log(searchFilters);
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

  const dataProp = { jobs: dataObj.jobs, companies: dataObj.companies } // Object without 'loading' property to pass into TabbedResultContainer
  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={h2Styles}>Recommended for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <div className='w-full mb-10'>
          <SearchBar 
            searchTerm={filterObject.title}
            setSearchTerm={handleSearchChange}
            placeholder={`Search for ${activeTab}...`}
            marginBottom='14' />
          { renderFilters( activeTab, handleFilterChange ) }
        </div>
        {/* Search Results */}
        <TabbedResultContainer 
          key={dataObj.jobs} // Required to re-render child component, child won't re-render if only props change but will if key changes
          dataObj={dataProp}
          loading={dataObj.loading}
          activeTab={activeTab}
          setActiveTab={handleTabChange} />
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