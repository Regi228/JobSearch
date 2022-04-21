import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getAppliedJobs } from '../../services/API';

const filterObject = {
  'Job Status': [
    'Any',
    'Open',
    'Closed'
  ]
}

const OPEN_STATUSES = ['Passive', 'Active'];
const CLOSED_STATUSES = ['Closed', 'Hired'];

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

  function handleFilterChange(_, filterValue) {
    if (filterValue === 'Any' ) {
      return setAppliedJobsObject({
        ...appliedJobsObject,
        filteredJobs: appliedJobsObject.jobs
      });
    }
    
    const filteredJobs = appliedJobsObject.jobs.filter(job => {
      if ( filterValue === 'Open' ) {
        return OPEN_STATUSES.includes(job.status);
      } else if ( filterValue === 'Closed' ) {
        return CLOSED_STATUSES.includes(job.status);
      }
    });
    setAppliedJobsObject({
      ...appliedJobsObject,
      filteredJobs
    });
  }

  return (
    <section>
      <DashboardHeader headerText='Your Applications' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={appliedJobsObject.filteredJobs}
        loading={appliedJobsObject.loading}
        type='job' />
    </section>
  )
}