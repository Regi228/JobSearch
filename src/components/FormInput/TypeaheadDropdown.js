import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

function Choice(label, isChosen, handleClick) {
  isChosen; //!
  return (
    <div 
      key={label + '-container'}
      className='inline-block px-4 py-2 m-1 bg-blue text-white rounded-2xl cursor-pointer'
      onClick={() => handleClick(label)}
    >
      <span>{label}</span>
    </div>
  )
}

Choice.propTypes = {
  label: PropTypes.string.isRequired,
  isChosen: PropTypes.bool.isRequired,
  handleClick: PropTypes.func.isRequired
}

function renderChosen(currentChosen) {
  return (
    <div className='grow'>
      <span>{ currentChosen.join(', ') }</span>
    </div>
  )
}

function renderDropdown(dropdownOpen, choices, currentChosen, handleClick) {
  if (dropdownOpen) {
    return (
      <div className='absolute scrollbar-hide flex flex-wrap overflow-y-auto top-20 left-0 w-full h-120 p-2 bg-white rounded-b-2xl shadow-resultCardShadow z-10'>
        {choices.map(choice => 
          <Choice 
            label={choice} 
            isActive={currentChosen.includes(choice)} 
            handleClick={handleClick}
            key={choice} />
        )}
      </div>
    )
  }
}

export default function TypeaheadDropdown({type, name, placeholder, choices, currentChosen, onChange, baseStyles}) {
  const [inputValue, setInputValue] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  // function handleAdd(choice) {
  //  add choice to currentChosen
  // }

  function handleClick(choice) {
    console.log(choice);
    if (!currentChosen.includes(choice)) {
      onChange([...currentChosen, choice]);
    } else {
      onChange(currentChosen.filter(item => item !== choice));
    }
  }

  useEffect(listenForOutsideClicks(listening, setListening, menuRef, setDropdownOpen), [dropdownOpen]);

  return (
    <div 
      className={baseStyles + 'relative'}
      ref={menuRef}  
    >
      <div
        className='flex items-center'
        onClick={() => setDropdownOpen(dropdownOpen => !dropdownOpen)}
      >
        { renderChosen(currentChosen) }
        <input 
          type={type}
          name={name}
          placeholder={currentChosen.length > 0 ? '' : placeholder}
          value={inputValue}
          className='shrink text-blue placeholder-blue font-bold py-2'
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      { renderDropdown(dropdownOpen, choices, currentChosen, handleClick) }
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
