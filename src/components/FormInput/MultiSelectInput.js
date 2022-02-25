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
      <div className='absolute top-[calc(100%_+_2px)] -left-[3px] w-[calc(100%_+_6px)] bg-white text-blue px-12 py-12 z-10 shadow-resultCardShadow'>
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

  console.log('currentChosen: ', currentChosen);
  const handleClick = (choice) => {
    console.log('Choice clicked: ', choice);
    setIsOpen(false);
    onChange(choice);
  }

  console.log('isOpen: ', isOpen);
  return (
    <div 
      id={name}
      className={baseStyles + 'flex items-center relative'}
      onClick={() => setIsOpen(true)}
    >
      <span className='text-blue'>
        {currentChosen ? currentChosen : placeholder}
      </span>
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
