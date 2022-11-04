import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import FilterSearch from '../FilterSearch';
import AccessibleDropdown from '../AccessibleDropdown';
import LoadingSpinner from '../LoadingSpinner';
import { jobFilterObject } from '../../utils/filterObjects';
import * as ROUTES from '../../routes';

function adjustJobFilterObject() {
  const adjustedJobFilterObject = { ...jobFilterObject };

  adjustedJobFilterObject['On-Site/Remote'][0] = 'Any Work Setting';
  adjustedJobFilterObject['Expertise'][0] = 'Any Expertise';

  return adjustedJobFilterObject;
}

export default function ExploreSearchMobile({ totalJobs, totalCompanies, loading }) {
  const navigate = useNavigate();
  const filterObject = adjustJobFilterObject();
  const [filterState, setFilterState] = useState({
    title: '',
    'On-Site/Remote': 'Any Work Setting',
    expertise: 'Any Expertise',
  });

  function handleSearchClick() {
    const params = {};
    if (filterState.title) {
      params.title = filterState.title;
    }
    if (filterState['On-Site/Remote'] !== 'Any Work Setting') {
      params['On-Site/Remote'] = filterState['On-Site/Remote'];
    }
    if (filterState.expertise !== 'Any Expertise') {
      params.expertise = filterState.expertise;
    }
    navigate(ROUTES.careers, { state: { ...params } });
  }

  function handleFilterChange(name, value) {
    setFilterState({
      ...filterState,
      [name]: value,
    });
  }

  function handleSearchChange(searchTerm) {
    handleFilterChange('title', searchTerm);
  }

  const containerStyles = ' absolute -bottom-76 h-144 flex flex-col items-center w-380 bg-gradient-to-b from-royalBlue to-aquaBlue rounded-2xl';

  if ( loading ) {
    return (
      <div className={containerStyles}>
        <LoadingSpinner color='#FDFDFD' />
      </div>
    );
  }
  return (
    <div className={containerStyles}>
      <h1 className='text-center'>Test</h1>
      <h5 className='text-[3rem] text-white font-spaceGrotesk font-semibold text-center mt-18 mb-16'>
        {`Search from ${totalJobs} Opportunities from ${totalCompanies} Companies`}
      </h5>
      <FilterSearch
        searchTerm={ filterState.title }
        setSearchTerm={ handleSearchChange }
        handleSearchClick={ handleSearchClick }
        placeholder='Job title or keywords'
        additionalClasses='w-[523px]'
      />
      <h1>Test</h1>
    </div>
  )
}

ExploreSearch.propTypes = {
  totalJobs: PropTypes.number,
  totalCompanies: PropTypes.number,
  loading: PropTypes.bool,
}
