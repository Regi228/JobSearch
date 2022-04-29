import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getSavedJobs } from '../../services/API';
import AuthService from '../../services/auth';
import { jobStatusFilter } from '../../utils/filterObjects';
import { openJobStatuses } from '../../utils/constants';

export default function SavedCareers() {
  const { user_id } = AuthService.getProfile();
  const [dataObject, setDataObject] = useState({
    careers: [],
    filteredCareers: [],
    loading: true,
  });
  useEffect(async () => {
    const savedCareersFromAPI = await getSavedJobs(user_id);
    setDataObject({
      careers: savedCareersFromAPI,
      filteredCareers: savedCareersFromAPI,
      loading: false,
    });
  }, []);

  function handleFilterChange(choice) {
    if ( choice === 'Any' ) {
      setDataObject({
        ...dataObject, 
        filteredCareers: dataObject.careers
      });
    } else if ( choice === 'Closed' ) {
      setDataObject({
        ...dataObject,
        filteredCareers: dataObject.careers.filter(job => !openJobStatuses.includes(job.status))
      });
    } else {
      setDataObject({
        ...dataObject, 
        filteredCareers: dataObject.careers.filter(job => openJobStatuses.includes(job.status))
      });
    }
  }

  console.log(dataObject.careers);
  return (
    <section className='mr-20'>
      <DashboardHeader headerText='Your Saved Careers' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={jobStatusFilter} />
      <ResultContainer
        results={dataObject.filteredCareers}
        type='job'
        loading={dataObject.loading}
      />
    </section>
  )
}