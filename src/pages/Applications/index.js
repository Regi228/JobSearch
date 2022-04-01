import { useState, useEffect, useContext } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CareerContext } from '../../services/CareerContext';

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
  const { careers } = useContext(CareerContext);

  useEffect(() => {
    console.log('API call to get user\'s applied careers');  // TODO: API: get applied careers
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
      <DashboardHeader headerText='Your Applications' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCareers}
        type='job' />
    </section>
  )
}