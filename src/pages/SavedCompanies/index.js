import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import API from '../../services/API';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';

const filterObject = {
  'Remote': [
    'Any',
    'Yes',
    'No'
  ]
}

export default function SavedCompanies() {
  const userId = AuthService.getProfile().user_id;
  const [filteredCompanies, setfilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    console.log('id: ', userId);
    const companiesFromAPI = await fetchSavedCompanies(userId);
    console.log(companiesFromAPI);
    setfilteredCompanies(companiesFromAPI);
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

async function fetchSavedCompanies(id) {
  const { data } = await API.get(
    ROUTES.APIsavedCareers,
    {
      params: {
        candidate: id
      }
    });
  return data.jobs;
}