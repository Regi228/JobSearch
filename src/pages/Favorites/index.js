

import AuthService from '../../services/auth';
import PageHeader from '../../components/PageHeader';
import { useGetSavedJobs } from '../../hooks/useGetSavedJobs';
import ResultContainer from '../../features/ResultContainer';

export default function Favorites() {
  const { user_id } = AuthService.getProfile();

  const {savedJobs, isLoading, total} = useGetSavedJobs(user_id);

  return (
    <section className='mr-20'>
      <PageHeader headerText='Your Favorites' />

      <ResultContainer
        results={savedJobs}
        loading={isLoading}
        type='jobs'
        limit={total}
        active={true}
        compact={true}
      />
      

    </section>
  )
}