import { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import Filters from '../../features/Filters';
import ResultContainer from '../../features/ResultContainer';
import { getSavedJobs } from '../../services/API';
import AuthService from '../../services/auth';
import { jobFilterObject } from '../../utils/filterObjects';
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

  function handleFilterChange( _, choice ) {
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

  return (
    <section className='mr-20'>
      <PageHeader headerText='Your Saved Careers' />
      <Filters
        handleFilterChange={handleFilterChange}
        defaultFilterObject={jobFilterObject} />
      <ResultContainer
        results={dataObject.filteredCareers}
        type='job'
        loading={dataObject.loading}
      />
    </section>
  )
}