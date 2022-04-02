import { useState, useEffect, useContext } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CompanyContext } from '../../services/CompanyContext';

const filterObject = {
  'Remote': [
    'Any',
    'Yes',
    'No'
  ]
}

export default function SavedCompanies() {
  const [filteredCompanies, setfilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { companies } = useContext(CompanyContext);

  useEffect(() => {
    console.log('API call to get user\'s saved companies'); // TODO: API: get saved companies
    setfilteredCompanies([companies[0]]);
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
      <DashboardHeader headerText='Your Saved Companies' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCompanies}
        type='company'
      />
    </section>
  )
}