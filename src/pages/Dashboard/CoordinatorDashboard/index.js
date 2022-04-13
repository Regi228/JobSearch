import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import SearchBar from '../../../components/SearchBar';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import Stats from '../../../components/Stats';
import { getCompanies, getJobs, getCandidates } from '../../../services/API';
import { jobFilterObject } from '../../../utils/filterObjects';
import { candidateFilterObject } from '../../../utils/filterObjects';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');

function renderFilters( activeTab, handleFilterChange ) {
  if ( activeTab === 'jobs' || activeTab === 'candidates' ) {
    const filterObject = activeTab === 'jobs' ? jobFilterObject : candidateFilterObject;
    return (
      <Filters 
        handleFilterChange={handleFilterChange}
        marginBottom='10'
        filterObject={filterObject}
      />
    )
  } else {
    return null;
  }
}
export default function CoordinatorDashboard({ userType }) {
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    candidates: [],
    loading: true
  });
  const [activeTab, setActiveTab] = useActiveTabState('jobs');
  const [searchTerm, setSearchTerm] = useState('');

  /* API CALL */
  useEffect(async ()=> {
    if ( dataObj.loading ) {
      const jobs = await getJobs(searchTerm);
      setDataObj({
        ...dataObj,
        jobs,
        loading: false
      });
    }
  }, [dataObj.loading]);


  /* FILTER RESULTS BY SEARCH TERM ON TAB OR SEARCH TERM CHANGE */
  useEffect(async () => {
    // Set dataObj based on activeTab
    if ( activeTab === 'candidates' ) {
      // TODO: API: Filter candidates by search term and filters
      const candidatesFromAPI = await getCandidates(searchTerm);
      setDataObj({...dataObj, candidates: candidatesFromAPI});

    } else if ( activeTab === 'jobs' ) {
      const jobsFromAPI = await getJobs(searchTerm);
      setDataObj({...dataObj, jobs: jobsFromAPI});

    } else {
      const companiesFromAPI = await getCompanies(searchTerm);
      setDataObj({...dataObj, companies: companiesFromAPI});

    }
  }, [searchTerm, activeTab]);
  
  /* CLEAR SEARCH TERM ON TAB SWITCH */
  useEffect(() => {
    setSearchTerm('');
    setDataObj({...dataObj, loading: true});
  }, [activeTab]);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setDataObj({...dataObj, jobs: dataObj.jobs});
    } else {
      const filteredJobs = dataObj.jobs.filter(job => job[filterType].includes(choice));
      setDataObj({...dataObj, jobs: filteredJobs});
    }
  }

  function handleSearchChange(searchTerm) {
    setDataObj({ ...dataObj, loading: true });
    setSearchTerm(searchTerm);
  }

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  console.log(dataObj);
  return (
    <>
      <Stats 
        headerStyles={headerStyles} 
        userType={userType}
      />
      {/* Filters */}
      <div className='w-full mb-10'>
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={handleSearchChange}
          placeholder={`Search for ${activeTab}...`}
          marginBottom='14' />
        { renderFilters( activeTab, handleFilterChange ) }
      </div>
      <div className={containerStyles}>
        <TabbedResultContainer 
          key={dataObj}
          dataObj={dataObj}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          loading={dataObj.loading} />
      </div>
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}