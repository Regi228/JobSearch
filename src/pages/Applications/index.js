import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getAppliedJobs } from '../../services/API';
import { jobStatusFilter } from '../../utils/filterObjects';
import { openJobStatuses } from '../../utils/constants';

export default function Applications() {
  const [appliedJobsObject, setAppliedJobsObject] = useState({
    jobs: [],
    filteredJobs: [],
    loading: true
  });

  useEffect( async () => {
    const appliedJobs = await getAppliedJobs();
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

  return (
    <section>
      <DashboardHeader headerText='Your Applications' />
      <Filters
        handleFilterChange={handleFilterChange}
        defaultFilterObject={jobStatusFilter} />
      <ResultContainer
        results={appliedJobsObject.filteredJobs}
        loading={appliedJobsObject.loading}
        type='job' />
    </section>
  )
}