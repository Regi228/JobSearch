import { useEffect, useState, useContext } from 'react';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import { CandidateContext } from '../../../services/CandidateContext';
// TODO: import API

export default function CompanyDashboard() {
  const { candidates } = useContext(CandidateContext);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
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
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <LoadingSpinner />
  }
  return (
    <>
      <h2 className={headerStyles + 'mb-12'}>Candidate Recommendations for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <Filters 
          handleFilterChange={handleFilterChange}
          filterType='candidates'
          marginBottom='16' />
        {/* Search Results */}
        <div className={containerStyles}>
          <TabbedResultContainer dataObj={ { candidates: filteredCandidates } } />
        </div>
      </div>
    </>
  )
}