import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import Dropdown from '../Dropdown';
import { BiChevronDown } from 'react-icons/bi';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

export default function TimeframeFilter({ choices, handleFilterChange }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState(choices[3]);
  const [listening, setListening] = useState(false);

  const menuRef = useRef(null);

  // TODO: Get filter to work with listing age
  function handleChoiceClick(choice) {
    setShowDropdown(false);
    setSelected(choice);
    handleFilterChange(choice);
  }

  function renderDropdown( showDropdown ) {
    if ( !showDropdown ) {
      return null
    }
  
    return (
      <Dropdown 
        choices={choices} 
        handleChoiceClick={handleChoiceClick} 
        color='blue'
      />
    )
  }

  // Used to close dropdown when clicking outside of it
  useEffect(listenForOutsideClicks(listening, setListening, menuRef, setShowDropdown), [showDropdown]);

  return (
    <div
      ref={menuRef}
      className='relative ml-10'>
      <div
        id='title-wrapper'
        onClick={() => setShowDropdown(showDropdown => !showDropdown)}
        className={'flex justify-between items-center pl-8 h-16 border-blue w-70 cursor-pointer' + (showDropdown ? ' border-t-2 border-x-2 rounded-t-2xl' : ' border-2 rounded-2xl')}>
        <p
          id='title'
          className='font-spaceGrotesk font-bold text-md text-blue'>{ selected }</p>
        <BiChevronDown className='w-10 h-10 mr-4 fill-blue' />
      </div>
      { renderDropdown( showDropdown ) }
    </div>
  )
}

TimeframeFilter.propTypes = {
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  handleFilterChange: PropTypes.func.isRequired
}