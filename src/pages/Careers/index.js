import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getJobs } from '../../services/API';
import { 
  jobFilterObject,
  defaultJobFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';

const RESULT_CONTAINER_TYPE = 'job';

export default function Careers() {
  const [dataObj, setDataObj] = useState({
    jobs: [],
    loading: true,
  });
  const [filterObject, setFilterObject] = useState(defaultJobFilterState); 


  useEffect(async () => {
    const searchFilters = buildSearchFilters(filterObject);
    const jobsFromAPI = await getJobs(searchFilters);
    setDataObj({
      jobs: jobsFromAPI || [],
      companies: []
    });
  }, [dataObj.loading]);

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setFilterObject({
      ...filterObject,
      title: searchTerm
    })
  }

  function handleSearchClick() {
    setDataObj({ ...dataObj, loading: true });
  }

  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setDataObj({ ...dataObj, loading: true });
  }

  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Careers' />
      <Filters 
        handleFilterChange={handleFilterChange}
        filterObject={jobFilterObject}
        searchTerm={filterObject.title}
        setSearchTerm={handleSearchChange}
        handleSearchClick={handleSearchClick}
        marginBottom='10'
      />
      <ResultContainer
        results={dataObj.jobs}
        loading={dataObj.loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}