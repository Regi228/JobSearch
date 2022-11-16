import { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import {BsClipboardCheck} from 'react-icons/bs';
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
    const appliedJobsWithDate = appliedJobs.map(job => {
      return {
        ...job,
        agoDate: job.appliedDate
      }});
    setAppliedJobsObject({
      jobs: appliedJobsWithDate,
      filteredJobs: appliedJobs,
      loading: false
    });
  }, []);

  return (
    <section>
      <PageHeader
        headerText='My InTulsa Featured Applications'
        IconComponent={BsClipboardCheck}
      />
      <p className='text-charcoal'>Please note: Only InTulsa Featured Career postings applications can be shown (Sent or Closed status).</p>
      <ResultContainer
        containerClass={'grid grid-cols-3 gap-16'}
        results={appliedJobsObject.filteredJobs}
        loading={appliedJobsObject.loading}
        type='job'
        compact={true}
        agoText={'Applied'}
      />
    </section>
  )
}