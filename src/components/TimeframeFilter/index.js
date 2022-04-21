import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import Dropdown from '../FilterDropdown';
import { BiChevronDown } from 'react-icons/bi';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

export default function TimeframeFilter({ choices, timeframe, handleFilterChange }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [listening, setListening] = useState(false);

  const menuRef = useRef(null);

  function handleChoiceClick(choice) {
    setShowDropdown(false);
    handleFilterChange(choice);
  }

  function renderDropdown( showDropdown ) {
    if ( !showDropdown ) {
      return null
    }
  
    const additionalStyles = {
      color: 'blue ',
      textColor: 'blue ',
    }
  
    return (
      <Dropdown 
        choices={choices} 
        handleChoiceClick={handleChoiceClick} 
        additionalStyles={additionalStyles}
      />
    )
  }

  // Used to close dropdown when clicking outside of it
  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, setShowDropdown);
  }, [showDropdown]);

  const dynamicStyles = showDropdown ? ' border-t-2 border-x-2 rounded-t-2xl ' : ' border-2 rounded-2xl ';
  const wrapperStyles = dynamicStyles + 'flex justify-between items-center pl-6 h-20 border-blue w-70 cursor-pointer';
  
  return (
    <div
      ref={menuRef}
      className='relative ml-10'>
      <div
        id='title-wrapper'
        onClick={() => setShowDropdown(showDropdown => !showDropdown)}
        className={ wrapperStyles }>
        <p
          id='title'
          className='font-spaceGrotesk font-bold text-md text-blue'>{ timeframe }</p>
        <BiChevronDown className='w-10 h-10 mr-4 fill-blue' />
      </div>
      { renderDropdown( showDropdown ) }
    </div>
  )
}

TimeframeFilter.propTypes = {
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  timeframe: PropTypes.string.isRequired,
  handleFilterChange: PropTypes.func.isRequired
}