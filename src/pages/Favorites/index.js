import { useState } from 'react'

import AuthService from '../../services/auth';
import PageHeader from '../../components/PageHeader';
import { useGetSavedJobs } from '../../hooks/queries/useGetSavedJobs';
import { useGetSavedCompanies } from '../../hooks/queries/useGetSavedCompanies';
import ResultContainer from '../../features/ResultContainer';
import TabContainer from '../../components/TabContainer';

export default function Favorites() {
  const { user_id } = AuthService.getProfile();

  const {savedJobs, isLoading: isLoadingJobs, total: totalJobs} = useGetSavedJobs({userId: user_id});
  const {savedCompanies, isLoading: isLoadingCompanies, total: totalCompanies} = useGetSavedCompanies({userId: user_id});
  const [activeTab, setActiveTab] = useState('careers');

  let results, loading, total, type;

  if (activeTab === 'careers') {
    results = savedJobs;
    loading = isLoadingJobs;
    total = totalJobs;
    type = 'job';
  } else {
    results = savedCompanies;
    loading = isLoadingCompanies;
    total = totalCompanies;
    type = 'companies';
  }

  return (
    <section className='mr-20'>
      <PageHeader headerText='Your Favorites' />

      <TabContainer
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabChoices={['careers', 'companies']}
        absolute={false}
      />

      <ResultContainer
        containerClass={'grid grid-cols-3 gap-16'}
        results={results}
        loading={loading}
        type={type}
        limit={total}
        active={true}
        compact={true}
        isFavoriteOverride={true}
      />
    </section>
  )
}