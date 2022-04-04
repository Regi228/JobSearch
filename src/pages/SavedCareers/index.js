import { useState, useEffect, useContext } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CareerContext } from '../../services/CareerContext';
import { fetchSavedJobs } from '../../services/API';
import AuthService from '../../services/auth';
import { jobStatusFilter } from '../../utils/filterObjects';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function SavedCareers() {
  const { user_id } = AuthService.getProfile();
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { careers } = useContext(CareerContext);

  useEffect(async () => {
    const savedCareersFromAPI = await fetchSavedJobs(user_id);
    console.log(savedCareersFromAPI);
    setfilteredCareers([careers[0]]);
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