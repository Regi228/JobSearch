import { useState, useEffect, useCallback } from 'react';
import debounce from 'lodash/debounce';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getJobs } from '../../services/API';
import { 
  jobFilterObject,
  defaultJobFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';

const PLACE_HOLDER = 'Search Careers...';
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
    setDataObj({ ...dataObj, loading: true });
    debounceSearchTermFunction( searchTerm );
  }

  /* Debounce functions will wait until user stops typing to send API call */
  const debounceSearchTermFunction = useCallback(
    debounce( handleDebounce, 300 ),
    []
  );

  async function handleDebounce( searchTerm ) {
    const searchFilters = buildSearchFilters({...filterObject, title: searchTerm});
    const jobsFromAPI = await getJobs( searchFilters );
    return setDataObj({
      jobs: jobsFromAPI || [],
      companies: [],
      loading: false
    });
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
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          searchTerm={filterObject.title}
          setSearchTerm={handleSearchChange}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
      </div>
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={jobFilterObject} />
      <ResultContainer
        results={dataObj.jobs}
        loading={dataObj.loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}