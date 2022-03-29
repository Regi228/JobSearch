import { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import checkmarkIcon from '../../assets/images/checkmark.png';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

function renderActiveIcon(choice, currentChosen) {
  if (choice === currentChosen || currentChosen.includes(choice)) {
    return(
      <img 
        src={checkmarkIcon} 
        alt="checkmark" 
        className="w-8 h-8 mr-2" />
    )
  }
}

function renderHorizontalRule(index, arrayLength) {
  if (index !== arrayLength - 1) {
    return (
      <hr className='border-blue border-1.5 border-solid my-4' />
    )
  }
}

function renderChoices(choices, currentChosen, isOpen, handleClick) {
  
  if ( isOpen ) {
    return (
      <div className='absolute top-full w-full max-h-140 overflow-y-auto bg-white text-blue px-12 py-12 z-10 shadow-resultCardShadow'>
        {choices.map((choice, index) => {
          return (<div key={choice + '-container'}>
            <div 
              onClick={() => handleClick(choice)}
              className='cursor-pointer flex items-center justify-between'
            >
              <span className='font-bold'>{choice}</span>
              {renderActiveIcon(choice, currentChosen)}
            </div>
            { renderHorizontalRule(index, choices.length) }
          </div>)
        })}
      </div>
    )
  } else {
    return null;
  }
}

export default function Dropdown(props) {
  const { 
    baseStyles, 
    choices, 
    currentChosen, 
    inputHeight,
    name, 
    onChange, 
    placeholder, 
    type } = props;
    
  const [isOpen, setIsOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  const handleClick = (choice) => {
    if ( type === 'multi-select' ) {
      if (currentChosen.includes(choice)) {
        onChange(name, currentChosen.filter(item => item !== choice));
      } else {
        onChange(name, [...currentChosen, choice]);
      }
    } else { // single select
      setIsOpen(false);
      onChange(name, choice);
    }
  }

  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, setIsOpen);
  }, [isOpen]);
  
  const renderValue = (type, name, currentChosen, placeholder) => {
    if (type === 'multi-select' && currentChosen.length > 0) {
      return currentChosen.join(', ');
    } else if ( type === 'single-select' && currentChosen !== '' ) {
      return currentChosen + suffix(name);
    } else {
      return placeholder;
    }
  }

  const suffix = (name) => {
    if (name === 'yearsExperience') { return ' years of experience'}
    else { return ''}
  }

  return (
    <div 
      id={name}
      ref={menuRef}
      className={'flex items-center relative mb-16 h-20 w-full'}
    >
      <div
        className={baseStyles + inputHeight + 'text-blue mb-0 flex items-center cursor-pointer'}
        onClick={() => setIsOpen(isOpen => !isOpen)}
      >
        { renderValue(type, name, currentChosen, placeholder) }
      </div>
      { renderChoices(choices, currentChosen, isOpen, handleClick) }
    </div>
  )
}

Dropdown.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  currentChosen: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string)
  ]).isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  baseStyles: PropTypes.string.isRequired,
  inputHeight: PropTypes.string.isRequired
}