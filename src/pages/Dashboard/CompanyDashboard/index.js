import { useEffect, useState } from 'react';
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
