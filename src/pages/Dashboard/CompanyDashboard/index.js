import { useEffect, useState, useContext } from 'react';
import Filters from '../../../components/Filters';
import ResultContainer from '../../../components/ResultContainer';
import { CandidateContext } from '../../../services/CandidateContext';
// TODO: import API

const filterObject = {
  'Location': [
    'Any',
    'Remote',
    'Tulsa, OK'
  ],
  'Specialty': [
    'Any',
    'Technology',
    'Sales & Biz Dev'
  ],
  'Listing Age': [
    'Any',
    'Last 7 days',
    'Last 14 days',
    'Last 30 days',
    'Last 90 days'
  ]
}

export default function CompanyDashboard() {
  const { candidates } = useContext(CandidateContext);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  // TODO: implement API to grab initial results
  useEffect(() => {
    setFilteredCandidates(candidates);
    setLoading(false);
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
  
  const containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <>
      <h2 className={headerStyles + 'mb-12'}>Candidate Recommendations for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <Filters 
          handleFilterChange={handleFilterChange}
          filterObject={filterObject} />
        {/* Search Results */}
        <ResultContainer
          header={'Candidates'}
          results={filteredCandidates}
          type={'candidate'} />
      </div>
    </>
  )
}