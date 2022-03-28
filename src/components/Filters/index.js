import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import locationIcon from '../../assets/images/location-icon.webp';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';
import Dropdown from '../Dropdown';

function renderDropdown( showDropdown, choices, handleChoiceClick ) {
  if ( !showDropdown ) {
    return null
  }

  const additionalStyles = {
    color: 'lightGray ',
    textColor: 'medGray ',
  }

  return (
    <Dropdown 
      choices={choices} 
      handleChoiceClick={handleChoiceClick} 
      additionalStyles={additionalStyles}
    />
  )
}

// TODO: Functionality for filter choices
function Filter({ filterType, choices, handleFilterChange }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState(filterType);
  const [listening, setListening] = useState(false);

  const menuRef = useRef(null);

  // TODO: Get filter to work with listing age
  function handleChoiceClick(choice) {
    setShowDropdown(false);
    setSelected(choice);
    handleFilterChange(filterType, choice);
  }

  // Used to close dropdown when clicking outside of it
  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, setShowDropdown);
  }, [showDropdown]);

  const dropdownBorder = showDropdown ? ' border-t-2 border-x-2 rounded-t-2xl' : ' border-2 rounded-2xl';
  const filterWidth = filterType === 'Location' ? ' w-72' : ' w-56';

  return (
    <div
      ref={menuRef}
      className='relative mb-4 ml-10'>
      <div
        id='title-wrapper'
        onClick={() => setShowDropdown(showDropdown => !showDropdown)}
        className={'flex items-center pl-4 h-20 border-lightGray cursor-pointer' + dropdownBorder + filterWidth}>
        {filterType === 'Location' && 
          <img
            src={locationIcon}
            alt='Location'
            className='max-w-10 max-h-10 mr-1' 
          />}
        <p
          id='title'
          className='font-spaceGrotesk font-bold text-md text-medGray'>{ selected }</p>
      </div>
      { renderDropdown( showDropdown, choices, handleChoiceClick ) }
    </div>
  )
}

Filter.propTypes = {
  filterType: PropTypes.string.isRequired,
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  handleFilterChange: PropTypes.func.isRequired
}

function filterChoicesByType(filterType) {
  if ( filterType === 'jobs' ) {
    return {
      'Remote': [
        'Any',
        'Remote',
        'On Site'
      ],
      'Career Level': [
        'Any',
        'Early',
        'Mid',
        'Senior',
        'Executive'
      ],
      'Category': [
        'Any',
        'Finance',
        'Marketing',
        'Operations',
        'Other',
        'Sales & Biz Dev',
        'Software & Engineering'
      ],
      'Relationship': [
        'Any',
        'InTulsa Featured',
        'Company Partners'
      ]
    };
  } else if ( filterType === 'candidates' ) {
    return {
      'Category': [
        'Any',
        'Finance',
        'Marketing',
        'Operations',
        'Other',
        'Sales & Biz Dev',
        'Software & Engineering'
      ],
      'Seniority': [
        'Any',
        'Early',
        'Mid',
        'Senior',
        'Executive'
      ],
      'Location': [
        'Any',
        'Remote',
        'Tulsa, OK'
      ],
      'Relocation': [
        'Any',
        'Yes',
        'No'
      ],
      'Remote Pref': [
        'Any',
        'Remote',
        'Hybrid',
        'On Site'
      ],
      'Employ Type': [
        'Any',
        'Full Time',
        'Part Time',
        'Contract'
      ],
      'US Authorized': [
        'Any',
        'Yes',
        'No'
      ],
      'Education': [
        'Any',
        'High School',
        'Associates',
        'Bachelors',
        'Masters'
      ]
    }
  } else {
    return {};
  }
}

function renderFiltersByType(handleFilterChange, filterType, dataArr) {
  console.log(dataArr);
  let filtersObj = filterChoicesByType(filterType, dataArr);

  return Object.entries(filtersObj).map( (entry) => {
    const [filterName, choices] = entry;

    return (
      <Filter
        key={filterName}
        filterType={filterName}
        choices={choices}
        handleFilterChange={handleFilterChange}
      />
    )
  })
}

export default function Filters({ handleFilterChange, marginBottom, filterType, dataArr }) {
  let containerStyles = 'flex flex-col md:flex-row justify-between w-full ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  return (
    <div className={ containerStyles }>
      <div className='flex justify-between items-center pr-6 md:pr-0'>
        <h5 className='font-bold text-xl mb-8'>Filters:</h5>
        <BsChevronDown className='md:hidden' />
      </div>
      <div className='flex flex-wrap md:flex-nowrap'>
        { renderFiltersByType(handleFilterChange, filterType, dataArr) }
      </div>
    </div>
  )
}

Filters.defaultProps = {
  dataArr: [],
}

Filters.propTypes = {
  handleFilterChange: PropTypes.func.isRequired,
  marginBottom: PropTypes.string,
  filterType: PropTypes.string.isRequired,
  dataArr: PropTypes.arrayOf(PropTypes.object).isRequired
}