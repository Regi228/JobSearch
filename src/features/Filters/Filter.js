import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { startCase } from 'lodash';
import downChevron from '../../assets/icons/chevron-down-gray.svg';
import { MdLocationOn } from 'react-icons/md';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';
import Dropdown from '../../components/FilterDropdown';

export default function Filter({ filterType, choices, chosen, handleFilterChange }) {
  const initialValue = chosen && chosen !== 'Any' ? chosen : startCase(filterType);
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
  const filterStyles = 'flex justify-between items-center pl-10 pr-3 h-18 border-midGrey bg-white cursor-pointer w-88 ' + dropdownBorder;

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
          className='text-md text-midGrey'>{ selected }</p>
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
  chosen: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number
  ]),
  handleFilterChange: PropTypes.func.isRequired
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