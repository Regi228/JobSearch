import { useEffect, useState } from 'react';
import Filters from '../../../components/Filters';
import ResultContainer from '../../../components/ResultContainer';
import AssistanceCard from './AssistanceCard';
import {
  candidateFilterObject,
  defaultCandidateFilterState as defaultFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
import { getCandidates } from '../../../services/API';
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';

export default function CompanyDashboard() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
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
        candidates: candidatesFromAPI || [],
        loading: false,
      })
    }
  }, [dataObj.loading]);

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
    setFilterObject({
      ...filterObject,
      'firstname': searchTerm
    });
  }

  function handleSearchClick() {
    setDataObj({ ...dataObj, loading: true });
  }

  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-royalBlue ';

  return (
    <>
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
            handleSearchClick={handleSearchClick}
          />
        </div>
        {/* Search Results */}
        <div className={containerStyles}>
          <ResultContainer 
            key={dataObj.candidates} // Needed to trigger re-render when filteredCandidates changes
            results={ dataObj.candidates }
            type='candidate'
            loading={dataObj.loading}
          />
        </div>
      </div>
    </>
  )
}