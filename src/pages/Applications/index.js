import { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import Filters from '../../features/Filters';
import ResultContainer from '../../features/ResultContainer';
import { getAppliedJobs } from '../../services/API';
import { jobFilterObject } from '../../utils/filterObjects';
import { openJobStatuses } from '../../utils/constants';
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

  function handleFilterChange( _, choice ) {
    if ( choice === 'Any' ) {
      setAppliedJobsObject({
        ...appliedJobsObject,
        filteredJobs: appliedJobsObject.jobs
      });
    } else if ( choice === 'Closed' ) {
      setAppliedJobsObject({
        ...appliedJobsObject,
        filteredJobs: appliedJobsObject.jobs.filter(job => !openJobStatuses.includes(job.status))
      });
    } else {
      setAppliedJobsObject({
        ...appliedJobsObject,
        filteredJobs: appliedJobsObject.jobs.filter(job => openJobStatuses.includes(job.status))
      });
    }
  }
  const jobs = appliedJobsObject['filteredJobs'];
  return (
    <section>
      <PageHeader headerText='Your Applications' />
      { renderFilters(jobs, handleFilterChange, jobFilterObject) }
      <ResultContainer
        results={appliedJobsObject.filteredJobs}
        loading={appliedJobsObject.loading}
        type='job' />
    </section>
  )
}

function renderFilters(jobs, handleFilterChange, jobFilterObject) {
  if( jobs.length === 0 ) {
    return null;
  }
  return (<>
    <Filters
      handleFilterChange={handleFilterChange}
      defaultFilterObject={jobFilterObject} />
  </>)
}
