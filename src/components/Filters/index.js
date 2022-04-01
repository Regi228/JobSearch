import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import { MdLocationOn } from 'react-icons/md';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';
import Dropdown from '../Dropdown';

// TODO: Functionality for filter choices
function Filter({ filterType, choices, handleFilterChange }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState(filterType);
  const [listening, setListening] = useState(false);

  const menuRef = useRef(null);

  function handleContainerClick() {
    setShowDropdown(showDropdown => !showDropdown);
  }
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
  const filterStyles = 'flex items-center pl-4 h-20 border-lightGray cursor-pointer' + dropdownBorder + filterWidth;

  return (
    <div
      ref={menuRef}
      className='relative ml-10 mb-4'>
      <div
        id='title-wrapper'
        onClick={handleContainerClick}
        className={filterStyles}>
        {filterType === 'Location' && 
          <MdLocationOn
            className='w-10 h-10 mr-1' 
            color='lightGray'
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

export default function Filters({ handleFilterChange }) {
  const locationChoices = [
    'Any',
    'Remote',
    'Tulsa, OK'
  ];
  const specialtyChoices = [
    'Any',
    'Technology',
    'Sales & Biz Dev'
  ];
  const listingAgeChoices = [
    'Any',
    'Last 7 days',
    'Last 14 days',
    'Last 30 days',
    'Last 90 days'
  ];

  return (
    <div className='flex flex-col md:flex-row justify-between items-center w-full mb-10'>
      <div  className='flex justify-between w-full items-center pr-6 md:pr-0'>
        <h5 className='font-bold text-xl mb-8'>Filters:</h5>
        <BsChevronDown className='md:hidden' />
      </div>
      <div className='flex flex-wrap md:flex-nowrap w-full'>
        <Filter
          filterType='Location'
          choices={locationChoices}
          handleFilterChange={handleFilterChange} />
        <Filter
          filterType='Specialty'
          choices={specialtyChoices}
          handleFilterChange={handleFilterChange} />
        <Filter
          filterType='Listing Age'
          choices={listingAgeChoices}
          handleFilterChange={handleFilterChange} />
      </div>
    </div>
  )
}

Filters.propTypes = {
  handleFilterChange: PropTypes.func.isRequired
}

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