import { useState } from 'react';
import PropTypes from 'prop-types'

function renderDropdown(choices, isOpen, handleClick) {
  if ( isOpen ) {
    return (
      <div className='absolute top-[calc(100%_+_2px)] -left-[3px] w-[calc(100%_+_6px)] bg-white text-blue px-12 py-12 z-10 shadow-resultCardShadow'>
        {choices.map((choice, idx) => {
          return (<>
            <div 
              key={choice} 
              onClick={() => handleClick(choice)}
              className='cursor-pointer'
            >
              {choice}
            </div>
            {idx !== choices.length - 1 && <hr className='border-blue border-1.5 border-solid my-4' />}
          </>)
        })}
      </div>
    )
  } else {
    return null;
  }
}

export default function Dropdown({ name, placeholder, choices, onChange, baseStyles }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (choice) => {
    console.log(choice);
    setIsOpen(false);
    onChange(choice);
  }

  console.log(isOpen);
  return (
    <div 
      id={name}
      className={baseStyles + 'flex items-center relative'}
      onClick={() => setIsOpen(true)}
    >
      <span className='text-blue'>
        {placeholder}
      </span>
      { renderDropdown(choices, isOpen, handleClick) }
    </div>
  )
}

Dropdown.propTypes = {
  name: PropTypes.string.isRequired,
  choices: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  baseStyles: PropTypes.string.isRequired
}
