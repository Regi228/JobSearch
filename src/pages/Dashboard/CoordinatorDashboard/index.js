import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DashboardHeader from '../../../components/DashboardHeader';
import Filters from '../../../components/Filters';
import TabContainer from '../../../components/TabContainer';
import ResultContainer from '../../../components/ResultContainer';
import Stats from '../../../components/Stats';
import { getCompanies, getJobs, getCandidates } from '../../../services/API';
import {
  candidateFilterObject,
  jobFilterObject,
  defaultJobFilterState,
  defaultCandidateFilterState,
  buildSearchFilters
} from '../../../utils/filterObjects';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');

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
  }

  function handleSearchClick() {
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

  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-royalBlue ';
  let filterTemplate = {};
  if ( activeTab === 'jobs' ) {
    filterTemplate = jobFilterObject;
  } else if ( activeTab === 'candidates' ) {
    filterTemplate = candidateFilterObject;
  }
  return (
    <>
      <DashboardHeader headerText={`Coordinator Dashboard`} />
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
        {/* Filters */}
        <Filters 
          handleFilterChange={handleFilterChange}
          marginBottom='10'
          defaultFilterObject={filterTemplate}
          filterObject={filterObject}
          searchTerm={filterObject.title}
          setSearchTerm={handleSearchChange}
          handleSearchClick={handleSearchClick}
        />
      </div>
      <ResultContainer 
        key={dataObj}
        results={dataObj[activeTab]}
        type={activeTab}
        loading={dataObj.loading} />
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}