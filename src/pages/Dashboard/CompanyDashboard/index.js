import { useEffect, useState, useContext } from 'react';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Filters from '../../../components/Filters';
import SearchBar from '../../../components/SearchBar';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import { CandidateContext } from '../../../services/CandidateContext';
import { candidateFilterObject } from '../../../utils/filterObjects';
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');
// TODO: import API

export default function CompanyDashboard() {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const [activeTab, setActiveTab] = useActiveTabState('candidates');
  const { candidates } = useContext(CandidateContext);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: API: Get data from API
    setTimeout(() => { // TODO: API: Remove when API is implemented
      setFilteredCandidates(candidates);
      setLoading(false);
    }, 250);
  }, []);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setFilteredCandidates(candidates);
    } else {
      const filteredCandidates = candidates.filter(candidate => candidate[filterType].includes(choice));
      setFilteredCandidates(filteredCandidates);
    }
  }

  useEffect(()=> {
    // Filter candidates where search term is found in first name or last name
    const filteredCandidates = candidates.filter(candidate => ( 
      candidate.firstName.toLowerCase().includes(searchTerm.toLowerCase()) 
        || 
      candidate.lastName.toLowerCase().includes(searchTerm.toLowerCase()) 
    ));

    setFilteredCandidates(filteredCandidates);
  }, [searchTerm]);
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <LoadingSpinner />
  }
  const candidatesObj = { candidates: filteredCandidates }; // TabbedResultContainer expects an object
  return (
    <>
      <h2 className={headerStyles + 'mb-12'}>Candidate Recommendations for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <div className='w-full mb-10'>
          <SearchBar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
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
            key={filteredCandidates} // Needed to trigger re-render when filteredCandidates changes
            dataObj={ candidatesObj }
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>
      </div>
    </>
  )
}