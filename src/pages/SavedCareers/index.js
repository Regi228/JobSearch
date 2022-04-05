import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { fetchSavedJobs } from '../../services/API';
import AuthService from '../../services/auth';
import { jobStatusFilter } from '../../utils/filterObjects';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function SavedCareers() {
  const { user_id } = AuthService.getProfile();
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    const savedCareersFromAPI = await fetchSavedJobs(user_id);
    setfilteredCareers(savedCareersFromAPI);
    setLoading(false);
  }, []);

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  if (loading) {
    return <LoadingSpinner />
  }
  return (
    <section>
      <DashboardHeader headerText='Your Saved Careers' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={jobStatusFilter} />
      <ResultContainer
        results={filteredCareers}
        type='job'
      />
    </section>
  )
}