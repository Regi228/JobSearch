import { useEffect, useState } from 'react';
import Filters from '../../../components/Filters';
import SearchBar from '../../../components/SearchBar';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import {
  candidateFilterObject,
  defaultCandidateFilterState as defaultFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
import { getCandidates } from '../../../services/API';
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');

export default function CompanyDashboard() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const [activeTab, setActiveTab] = useActiveTabState('candidates');
  const [dataObj, setDataObj] = useState({
    candidates: [],
    loading: true,
  });
  const [filterObject, setFilterObject] = useState(defaultFilterState); 

  useEffect(async () => {
    if ( dataObj.loading ) {
      const searchFilters = buildSearchFilters(filterObject);
      const candidatesFromAPI = await getCandidates(searchFilters);
      setDataObj({
        candidates: candidatesFromAPI,
        loading: false,
      })
    }
  }, [dataObj.loading]);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  async function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setDataObj({ ...dataObj, loading: true });
  }

  function handleSearchChange(searchTerm) {
    setDataObj({ ...dataObj, loading: true });
    setFilterObject({
      ...filterObject,
      'firstname': searchTerm
    });
  }
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  const candidatesObj = { candidates: dataObj.candidates }; // TabbedResultContainer expects an object
  return (
    <>
      <h2 className={headerStyles + 'mb-12'}>Candidate Recommendations for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <div className='w-full mb-10'>
          <SearchBar 
            searchTerm={filterObject.firstname}
            setSearchTerm={handleSearchChange}
            placeholder='Search by name...'
            marginBottom='14' />
          <Filters 
            handleFilterChange={handleFilterChange}
            filterObject={candidateFilterObject}
            marginBottom='16' />
        </div>
        {/* Search Results */}
        <div className={containerStyles}>
          <TabbedResultContainer 
            key={dataObj.candidates} // Needed to trigger re-render when filteredCandidates changes
            dataObj={ candidatesObj }
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            loading={dataObj.loading}
          />
        </div>
      </div>
    </>
  )
}