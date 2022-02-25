import { useState } from 'react';
import PropTypes from 'prop-types'

function renderHorizontalRule(idx, arrLength) {
  if (idx !== arrLength - 1) {
    return (
      <hr className='border-blue border-1.5 border-solid my-4' />
    )
  }
}

function renderChoice(choices, isOpen, handleClick) {
  if ( isOpen ) {
    return (
      <div className='absolute top-full w-full bg-white text-blue px-12 py-12 z-10 shadow-resultCardShadow'>
        {choices.map((choice, idx) => {
          return (<div key={choice + '-container'}>
            <div 
              onClick={() => handleClick(choice)}
              className='cursor-pointer'
            >
              {choice}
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

  const handleClick = (choice) => {
    setIsOpen(false);
    onChange(choice);
  }

  return (
    <div 
      id={name}
      className={'flex items-center relative mb-16 h-20'}
    >
      <div
        className={baseStyles + 'text-blue mb-0 flex items-center cursor-pointer'}
        onClick={() => setIsOpen(true)}
      >
        {currentChosen ? currentChosen : placeholder}
      </div>
      { renderChoice(choices, isOpen, handleClick) }
    </div>
  )
}

Dropdown.propTypes = {
  name: PropTypes.string.isRequired,
  choices: PropTypes.arrayOf(PropTypes.string).isRequired,
  currentChosen: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  baseStyles: PropTypes.string.isRequired
}
