import { useState, useEffect, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CandidateContext } from '../../services/CandidateContext';
import AuthService from '../../services/auth';

const filterObject = {
  'Status': [
    'Any',
    'Looking',
    'Inactive'
  ]
}

export default function SavedCandidates() {
  // Redirect if userRole is 'candidate', candidates should not be able to see other candidates
  const { role } = AuthService.getProfile();
  if (role === 'candidate') {
    return <Navigate to='/' />
  }
  
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const { candidates } = useContext(CandidateContext);

  useEffect(() => {
    console.log('API call to get user\'s saved candidates'); // TODO: API: get saved candidates
    setFilteredCandidates([candidates[0]]);
    setLoading(false);
  }, []);

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <section>
      <DashboardHeader headerText='Your Saved Candidates' />
      <Filters
        handleFilterChange={handleFilterChange}
        defaultFilterObject={filterObject} />
      <ResultContainer
        results={filteredCandidates}
        type='candidate'
      />
    </section>
  )
}