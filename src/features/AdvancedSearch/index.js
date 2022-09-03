import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import ResultContainer from '../../features/ResultContainer';
import TabContainer from '../../components/TabContainer';
import CandidateFilterLayout from './CandidateFilterLayout';
import { getCompanies, getJobs, getCandidates } from '../../services/API';
import {
  candidateFilterObject,
  jobFilterObject,
  defaultJobFilterState,
  defaultCandidateFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');

const availableTabChoicesByUserType = {
  coordinator: ['candidates', 'jobs', 'companies'],
  candidate: ['jobs', 'companies'],
  company: ['candidates', 'jobs']
}

export default function AdvancedSearch({ userType, isTabsDisabled }) {
  /* STATE */
  // ActiveTabState is used to persist the active tab when revisiting the page
  const [activeTab, setActiveTab] = useActiveTabState( userType === 'candidate' ? 'jobs' : 'candidates' );
  const [dataObj, setDataObj] = useState({ // TODO: Enhancement: Memoize this state
    jobs: [],
    companies: [],
    candidates: [],
    loading: true
  });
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
  
  let filterTemplate = {};
  if ( activeTab === 'jobs' ) {
    filterTemplate = jobFilterObject;
  } else if ( activeTab === 'candidates' ) {
    filterTemplate = candidateFilterObject;
  }

  const filterProps = {
    handleFilterChange: handleFilterChange,
    defaultFilterObject: filterTemplate,
    filterObject: filterObject,
    searchTerm: filterObject.title,
    setSearchTerm: handleSearchChange,
    handleSearchClick: handleSearchClick,
  };
  return (
    <div className='w-full pt-14'>
      <div className='relative w-full max-w-400 bg-grey rounded-2xl border border-disabledGrey pt-28 px-xxl-4 pb-xxl'>
        <TabContainer
          tabChoices={ availableTabChoicesByUserType[userType] }
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          isLocked={!!isTabsDisabled}
        />
        <FilterLayout
          activeTab={activeTab}
          filterProps={filterProps}
        />
        {/* <Filters 
          handleFilterChange={handleFilterChange}
          defaultFilterObject={filterTemplate}
          filterObject={filterObject}
          searchTerm={filterObject.title}
          setSearchTerm={handleSearchChange}
          handleSearchClick={handleSearchClick}
        /> */}
      </div>
      <ResultContainer 
        key={dataObj}
        results={dataObj[activeTab]}
        type={activeTab}
        loading={dataObj.loading} />
    </div>
  )
}

AdvancedSearch.propTypes = {
  userType: PropTypes.string.isRequired,
  isTabsDisabled: PropTypes.bool
}

function FilterLayout({ activeTab, filterProps }) {
  switch (activeTab) {
    case 'candidates':
      return <CandidateFilterLayout {...filterProps} />
    // case 'jobs':
    //   return <JobFilterLayout {...filterProps} />
    // case 'companies':
    //   return <CompanyFilterLayout {...filterProps} />
    default:
      return null;
  }
}

FilterLayout.propTypes = {
  activeTab: PropTypes.string.isRequired,
  filterProps: PropTypes.object.isRequired
}