import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getSavedCandidates } from '../../services/API';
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
  
  const [candidateData, setCandidateData] = useState({
    candidates: [],
    filteredCandidates: [],
    loading: true,
  });

  useEffect( async () => {
    const savedCandidates = await getSavedCandidates();
    setCandidateData({
      candidates: savedCandidates,
      filteredCandidates: savedCandidates,
      loading: false,
    });
  }, []);

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  if (candidateData.loading) {
    return <div>Loading...</div>
  }
  return (
    <section>
      <DashboardHeader headerText='Your Saved Candidates' />
      <Filters
        handleFilterChange={handleFilterChange}
        defaultFilterObject={filterObject} />
      <ResultContainer
        results={candidateData.filteredCandidates}
        type='candidate'
      />
    </section>
  )
}