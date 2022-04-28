import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import SearchBar from '../../../components/SearchBar';
import Filters from '../../../components/Filters';
import TabContainer from '../../../components/TabContainer';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import Stats from '../../../components/Stats';
import { getCompanies, getJobs, getCandidates } from '../../../services/API';
import {
  jobFilterObject,
  defaultJobFilterState,
  defaultCandidateFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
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
  const initialFilterState = activeTab === 'jobs' ? defaultJobFilterState : {...defaultCandidateFilterState, title: ''};
  const [filterObject, setFilterObject] = useState(initialFilterState);

  /* FILTER RESULTS BY SEARCH TERM ON TAB OR SEARCH TERM CHANGE */
  useEffect(async () => {
    // Set dataObj based on activeTab
    if ( activeTab === 'candidates' ) {
      const modifiedFilterObject = {
        ...filterObject,
        firstname: filterObject.title
      }
      delete modifiedFilterObject.title;
      
      const searchFilters = buildSearchFilters(modifiedFilterObject);
      const candidatesFromAPI = await getCandidates(searchFilters);

      setDataObj({
        ...dataObj,
        candidates: candidatesFromAPI || [],
        loading: false
      });

    } else if ( activeTab === 'jobs' ) {
      const searchFilters = buildSearchFilters(filterObject);
      const jobsFromAPI = await getJobs(searchFilters);
      setDataObj({
        ...dataObj,
        jobs: jobsFromAPI || [],
        loading: false
      })

    } else {
      const companiesFromAPI = await getCompanies(filterObject.title);
      setDataObj({
        ...dataObj,
        companies: companiesFromAPI || [],
        loading: false
      })
    }
  }, [dataObj.loading, activeTab]);
  
  /* CLEAR SEARCH TERM ON TAB SWITCH */
  useEffect(() => {
    setFilterObject({...filterObject, title: ''});
    setDataObj({...dataObj, loading: true});
  }, [activeTab]);

  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setDataObj({ ...dataObj, loading: true });
  }

  function handleSearchChange(searchTerm) {
    setFilterObject({...filterObject, title: searchTerm});
    setDataObj({ ...dataObj, loading: true });
  }

  function handleTabChange(tabChoice) {
    if ( tabChoice === 'jobs' ) {
      setFilterObject(defaultJobFilterState);
    } else if ( tabChoice === 'candidates' ) {
      setFilterObject(defaultCandidateFilterState);
    }
    setActiveTab(tabChoice);
  }

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  return (
    <>
      <Stats 
        headerStyles={headerStyles} 
        userType={userType}
      />
      <div className='w-full mb-10'>
        <TabContainer
          tabChoices={['jobs', 'companies', 'candidates']}
          activeTab={activeTab}
          setActiveTab={handleTabChange}
        />
        <SearchBar 
          searchTerm={filterObject.title}
          setSearchTerm={handleSearchChange}
          placeholder={`Search for ${activeTab}...`}
          marginBottom='14' />
        {/* Filters */}
        { renderFilters( activeTab, handleFilterChange ) }
      </div>
      <div className={containerStyles}>
        <TabbedResultContainer 
          key={dataObj}
          dataObj={dataObj}
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          loading={dataObj.loading} />
      </div>
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}