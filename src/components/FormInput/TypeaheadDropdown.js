import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';
import ChoiceTag from '../ChoiceTag';

function renderChosen(currentChosen, handleClick) {
  return (
    <div>
      {currentChosen.map(choice => 
        <ChoiceTag 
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
      <div className='absolute scrollbar-hide flex flex-wrap overflow-y-auto top-19 left-0 w-full max-h-120 p-2 bg-white rounded-b-2xl shadow-resultCardShadow z-10'>
        { renderChosen(currentChosen, handleClick) }
        {filteredChoices.map(choice => 
          <ChoiceTag 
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
  const [filteredChoices, setFilteredChoices] = useState(choices);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  // function handleAdd(choice) {
  //  add choice to currentChosen
  // }

  function handleClick(choice) {
    if (!currentChosen.includes(choice)) {
      onChange(name, [...currentChosen, choice]);
    } else {
      onChange(name, currentChosen.filter(item => item !== choice));
    }
  }

  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, setDropdownOpen);
    if (!dropdownOpen) setInputValue('');
  }, [dropdownOpen]);
  
  useEffect(() => {
    setFilteredChoices(choices.filter(choice => choice.toLowerCase().includes(inputValue.toLowerCase())));
  }, [inputValue]);

  return (
    <div 
      className={baseStyles + 'relative mb-2'}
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
      { renderDropdown(dropdownOpen, filteredChoices, currentChosen, handleClick) }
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
