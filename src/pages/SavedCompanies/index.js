import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import LoadingSpinner from '../../components/LoadingSpinner';
import ResultContainer from '../../components/ResultContainer';
import { getSavedCompanies } from '../../services/API';
import AuthService from '../../services/auth';

export default function SavedCompanies() {
  const userId = AuthService.getProfile().user_id;
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    console.log('id: ', userId);
    const companiesFromAPI = await getSavedCompanies(userId);
    console.log(companiesFromAPI);
    setCompanies(companiesFromAPI);
    setLoading(false);
  }, []);

  if (loading) {
    return <LoadingSpinner />
  }
  return (
    <section className='mr-20'>
      <DashboardHeader headerText='Your Saved Companies' />
      <ResultContainer
        results={companies}
        type='company'
      />
    </section>
  )
}