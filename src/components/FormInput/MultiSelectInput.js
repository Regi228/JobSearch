import { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import checkmarkIcon from '../../assets/images/checkmark.png';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

function renderActiveIcon(choice, currentChosen) {
  if (currentChosen.includes(choice)) {
    return(
      <img 
        src={checkmarkIcon} 
        alt="checkmark" 
        className="w-8 h-8 mr-2" />
    )
  }
}

function renderHorizontalRule(idx, arrLength) {
  if (idx !== arrLength - 1) {
    return (
      <hr className='border-blue border-1.5 border-solid my-4' />
    )
  }
}

function renderChoice(choices, currentChosen, isOpen, handleClick) {
  
  if ( isOpen ) {
    return (
      <div className='absolute top-full w-full bg-white text-blue px-12 py-12 z-10 shadow-resultCardShadow'>
        {choices.map((choice, idx) => {
          return (<div key={choice + '-container'}>
            <div 
              onClick={() => handleClick(choice)}
              className='cursor-pointer flex items-center justify-between'
            >
              <span className='font-bold'>{choice}</span>
              {renderActiveIcon(choice, currentChosen)}
            </div>
            { renderHorizontalRule(idx, choices.length) }
          </div>)
        })}
      </div>
    )
  } else {
    return null;
  }
}

export default function Dropdown({ name, placeholder, choices, currentChosen, onChange, baseStyles }) {
  const [isOpen, setIsOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  const handleClick = (choice) => {
    if (currentChosen.includes(choice)) {
      onChange(currentChosen.filter(item => item !== choice));
    } else {
      onChange([...currentChosen, choice]);
    }
  }

  useEffect(listenForOutsideClicks(listening, setListening, menuRef, setIsOpen), [isOpen]);
  
  return (
    <div 
      id={name}
      ref={menuRef}
      className={'flex items-center relative mb-16 h-20'}
    >
      <div
        className={baseStyles + 'text-blue mb-0 flex items-center cursor-pointer'}
        onClick={() => setIsOpen(isOpen => !isOpen)}
      >
        {currentChosen.length > 0 ? currentChosen.join(', ') : placeholder}
      </div>
      { renderChoice(choices, currentChosen, isOpen, handleClick) }
    </div>
  )
}

Dropdown.propTypes = {
  name: PropTypes.string.isRequired,
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  currentChosen: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  baseStyles: PropTypes.string.isRequired
}
