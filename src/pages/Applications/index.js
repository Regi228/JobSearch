import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getAppliedJobs } from '../../services/API';

const filterObject = {
  'Job Status': [
    'Any',
    'Open',
    'Closed'
  ]
}

export default function Applications() {
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect( async () => {
    const appliedJobs = await getAppliedJobs();
    setfilteredCareers(appliedJobs);
    setLoading(false);
  }, []);

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  return (
    <section>
      <DashboardHeader headerText='Your Applications' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCareers}
        loading={loading}
        type='job' />
    </section>
  )
}