import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

function renderChosen(currentChosen) {
  return (
    <div>
      {currentChosen.map((choice, idx) => {
        return (
          <span key={choice + '-chosen'}>
            {choice}
            {idx !== currentChosen.length - 1 ? ', ' : ''}
          </span>
        )
      })}
    </div>
  )
}

function renderDropdown(dropdownOpen) {
  if (dropdownOpen) {
    return (
      <div className='absolute top-20 left-0 w-full h-full bg-white rounded-b-2xl shadow-resultCardshadow z-10'>Bark</div>
    )
  }
}

export default function TypeaheadDropdown({type, name, placeholder, choices, currentChosen, onChange, baseStyles}) {
  const [inputValue, setInputValue] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);
  onChange; //!
  // TODO: Handler for dropdown open/close change

  // function handleAdd(choice) {
  //  add choice to currentChosen
  // }
  useEffect(listenForOutsideClicks(listening, setListening, menuRef, setDropdownOpen), [dropdownOpen]);

  return (
    <div 
      className='relative'
      ref={menuRef}  
    >
      { renderChosen(currentChosen) }
      <input 
        type={type}
        name={name}
        className={baseStyles}
        placeholder={placeholder}
        value={inputValue}
        onClick={() => setDropdownOpen(dropdownOpen => !dropdownOpen)}
        onChange={(e) => setInputValue(e.target.value)}
      />
      { renderDropdown(dropdownOpen, choices) }
    </div>
  )
}

TypeaheadDropdown.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  currentChosen: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}
