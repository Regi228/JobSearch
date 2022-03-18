import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';
import ChoiceTag from '../ChoiceTag';
import ChoiceListItem from '../ChoiceListItem';

function renderChosen(dropdownType, currentChosen, handleClick) {
  if ( dropdownType !== 'tags' ) { 
    return null; 
  }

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

function renderTags(choices, handleClick) {
  return choices.map(choice => 
    <ChoiceTag 
      label={choice} 
      isActive={false} 
      handleClick={handleClick}
      key={choice} />
  )
}

function renderList(choices, currentChosen, handleClick) {
  console.log(currentChosen);
  return choices.map((choice, index) => 
    <ChoiceListItem 
      job={choice}
      handleClick={handleClick}
      currentlyChosen={currentChosen.includes(choice.id)}
      isLastItem={index === choices.length - 1}
      key={choice.id} />
  )
}

function renderDropdown(dropdownType, dropdownOpen, choices, currentChosen, handleClick, inputHeight) {
  const filteredChoices = choices.filter(choice => !currentChosen.includes(choice));
  const offsetY = inputHeight.split('-')[1];
  if (dropdownOpen) {
    return (
      <div className={'absolute scrollbar-hide flex flex-wrap overflow-y-auto w-full max-h-120 p-2 bg-white rounded-b-2xl shadow-resultCardShadow z-10 left-0 top-' + offsetY}>
        { renderChosen(dropdownType, currentChosen, handleClick) }
        { dropdownType === 'tags' ? renderTags(filteredChoices, handleClick) : renderList(filteredChoices, currentChosen, handleClick) }
      </div>
    )
  }
}

export default function TypeaheadDropdown({type, dropdownType, name, placeholder, choices, currentChosen, onChange, baseStyles, inputHeight}) {
  const [inputValue, setInputValue] = useState('');
  const [filteredChoices, setFilteredChoices] = useState(choices);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);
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
    if (dropdownType === 'tags') {
      setFilteredChoices(choices.filter(choice => choice.toLowerCase().includes(inputValue.toLowerCase())));
    }
  }, [inputValue]);

  return (
    <div 
      className='relative'
      ref={menuRef}  
    >
      <input 
        type={type}
        name={name}
        placeholder={placeholder}
        value={inputValue}
        className={baseStyles + inputHeight + 'mb-2'}
        onClick={() => setDropdownOpen(dropdownOpen => !dropdownOpen)}
        onChange={(e) => setInputValue(e.target.value)}
      />
      { renderDropdown(dropdownType, dropdownOpen, filteredChoices, currentChosen, handleClick, inputHeight) }
    </div>
  )
}

TypeaheadDropdown.propTypes = {
  type: PropTypes.string.isRequired,
  dropdownType: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  choices: PropTypes.array.isRequired,
  currentChosen: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired,
  inputHeight: PropTypes.string.isRequired
}
