import { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import ResultContainer from '../../features/ResultContainer';
import { getAppliedJobs } from '../../services/API';
import AuthService from '../../services/auth';

export default function Applications() {
  const profile = AuthService.getProfile();
  const [appliedJobsObject, setAppliedJobsObject] = useState({
    jobs: [],
    filteredJobs: [],
    loading: true
  });

  useEffect( async () => {
    const appliedJobs = await getAppliedJobs(profile.user_id);
    setAppliedJobsObject({
      jobs: appliedJobs,
      filteredJobs: appliedJobs,
      loading: false
    });
  }, []);

  return (
    <section>
      <PageHeader headerText='Your Applications' />
      <ResultContainer
        results={appliedJobsObject.filteredJobs}
        loading={appliedJobsObject.loading}
        type='job' />
    </section>
  )
}