import { useState, useEffect, useContext } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CareerContext } from '../../services/CareerContext';
// import { fetchJobs } from '../../services/API';
import { jobStatusFilter } from '../../utils/filterObjects';

export default function SavedCareers() {
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { careers } = useContext(CareerContext);

  useEffect(() => {
    console.log('API call to get user\'s saved careers'); // TODO: API: get saved careers
    setfilteredCareers([careers[0]]);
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