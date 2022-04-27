import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import { MdLocationOn } from 'react-icons/md';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';
import Dropdown from '../FilterDropdown';

function Filter({ filterType, choices, handleFilterChange }) {
  const initialValue = filterType === 'Expertise' ? 'Category' : filterType
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState(initialValue);
  const [listening, setListening] = useState(false);

  const menuRef = useRef(null);

  function handleContainerClick() {
    setShowDropdown(showDropdown => !showDropdown);
  }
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
      className='relative mb-4 ml-10'>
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
  choices: PropTypes.arrayOf(PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
  ])).isRequired,
  handleFilterChange: PropTypes.func.isRequired
}

export default function Filters({ handleFilterChange, filterObject, marginBottom }) {
  let containerStyles = 'flex flex-col vw-768:flex-row justify-between w-full max-w-400 ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  return (
    <div className={ containerStyles }>
      <div className='flex justify-between items-start pr-6 vw-768:pr-0'>
        <h5 className='font-bold text-xl mb-8 mt-2'>Filters:</h5>
        <BsChevronDown className='vw-768:hidden' />
      </div>
      <div className='flex flex-wrap'>
        { renderFilters(filterObject, handleFilterChange) }
      </div>
    </div>
  )
}

Filters.propTypes = {
  handleFilterChange: PropTypes.func.isRequired,
  marginBottom: PropTypes.string,
  filterObject: PropTypes.object.isRequired // Shape changes significantly
}

function renderFilters(filterObject, handleFilterChange) {
  return Object.entries(filterObject).map(([key, value]) => {
    const filterType = key;
    const choices = value;
    return (
      <Filter
        key={filterType}
        filterType={filterType}
        choices={choices}
        handleFilterChange={handleFilterChange}
      />
    )
  })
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