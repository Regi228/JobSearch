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
  ],
  'Filter 1': [
    'Any',
    'Option 1',
    'Option 2'
  ],
  'Filter 2': [
    'Any',
    'Option 1',
    'Option 2'
  ],
  'Filter 3': [
    'Any',
    'Option 1',
    'Option 2'
  ],
}

export default function ActiveCareers() {
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { careers } = useContext(CareerContext);

  useEffect(() => {
    console.log('API call to get company\'s active careers'); // TODO: API: get active careers
    const careersByCompany = careers.filter(career => career.company === 'Kum N Go');
    setfilteredCareers(careersByCompany);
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
      <DashboardHeader headerText='Active Careers' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCareers}
        type='job' />
    </section>
  )
}