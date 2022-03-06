import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

function Choice({ label, isActive, handleClick }) {
  let choiceStyles = 'inline-block px-4 py-2 m-1 rounded-2xl cursor-pointer ';
  isActive ? choiceStyles += 'bg-blue text-white' : choiceStyles += 'bg-gray text-white';

  return (
    <div 
      key={label + '-container'}
      className={'multi-select-choice ' + choiceStyles}
      onClick={() => handleClick(label)}
    >
      <span className='multi-select-choice'>{label}</span>
    </div>
  )
}

Choice.propTypes = {
  label: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  handleClick: PropTypes.func.isRequired
}

function renderChosen(currentChosen, handleClick) {
  return (
    <div>
      {currentChosen.map(choice => 
        <Choice 
          label={choice} 
          isActive={currentChosen.includes(choice)} 
          handleClick={() => handleClick(choice)}
          key={choice} />
      )}
    </div>
  )
}

function renderDropdown(dropdownOpen, choices, currentChosen, handleClick) {
  const filteredChoices = choices.filter(choice => !currentChosen.includes(choice));

  if (dropdownOpen) {
    return (
      <div className='absolute scrollbar-hide flex flex-wrap overflow-y-auto top-19 left-0 w-full h-120 p-2 bg-white rounded-b-2xl shadow-resultCardShadow z-10'>
        { renderChosen(currentChosen, handleClick) }
        {filteredChoices.map(choice => 
          <Choice 
            label={choice} 
            isActive={false} 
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
    if (!currentChosen.includes(choice)) {
      onChange([...currentChosen, choice]);
    } else {
      onChange(currentChosen.filter(item => item !== choice));
    }
  }

  useEffect(listenForOutsideClicks(listening, setListening, menuRef, setDropdownOpen, ), [dropdownOpen]);

  return (
    <div 
      className={baseStyles + 'relative mb-10'}
      ref={menuRef}  
    >
      <input 
        type={type}
        name={name}
        placeholder={placeholder}
        value={inputValue}
        className='w-full h-full text-blue placeholder-blue font-bold'
        onFocus={() => setDropdownOpen(true)}
        onChange={(e) => setInputValue(e.target.value)}
      />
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
