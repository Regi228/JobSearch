import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import downChevron from '../../assets/images/chevron-down-gray.svg';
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

  const dropdownBorder = showDropdown ? ' border-2 rounded-t-lg' : ' border-2 rounded-lg';
  const filterStyles = 'flex justify-between items-center pl-10 pr-3 h-18 border-gray bg-white cursor-pointer w-88 ' + dropdownBorder;

  return (
    <div
      ref={menuRef}
      className='relative mb-4 mr-18'>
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
          className='font-bold text-md text-lightGray'>{ selected }</p>
        <img
          src={downChevron}
          alt='open'
          className='w-6 h-4'
        />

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
  let containerStyles = 'w-full max-w-400 ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  return (
    <div className={ containerStyles }>
      <h4 className='font-bold text-slateGray text-h4 mb-8 mt-2'>Filter</h4>
      <div className='flex flex-wrap bg-smokeGray pt-10 pb-6 px-14'>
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
    textColor: 'slateGray',
  }

  return (
    <Dropdown 
      choices={choices} 
      handleChoiceClick={handleChoiceClick} 
      additionalStyles={additionalStyles}
    />
  )
}