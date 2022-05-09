import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
  // Get location state and add any existing filters to the initial filter state
  const { state } = useLocation();
  const initialState = state && Object.keys(state).length > 0 ? { ...defaultJobFilterState, ...state} : defaultJobFilterState;
  // State
  const [dataObj, setDataObj] = useState({
    jobs: [],
    loading: true,
  });
  const [filterObject, setFilterObject] = useState(initialState);

  useEffect(async () => {
    console.log('filterObject', filterObject);
    const searchFilters = buildSearchFilters(filterObject);
    console.log('searchFilters', searchFilters);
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
        defaultFilterObject={jobFilterObject}
        filterObject={filterObject}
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