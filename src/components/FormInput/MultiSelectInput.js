import PropTypes from 'prop-types'

export default function Dropdown({ name, placeholder, choices, onChange, baseStyles }) {
  console.log('Dropdown.js:', choices, onChange, placeholder);

  return (
    <div 
      id={name}
      className={baseStyles + 'flex items-center relative'}
    >
      <span 
        className='text-blue'
      >
        {placeholder}
      </span>
      <div className='absolute top-[calc(100%_+_2px)] -left-[3px] w-[calc(100%_+_6px)] bg-white text-blue px-12 py-12 z-10 shadow-resultCardShadow'>
        {choices.map((choice, idx) => {
          return (<>
            <div key={choice}>{choice}</div>
            {idx !== choices.length - 1 && <hr className='border-blue border-1.5 border-solid my-4' />}
          </>)
        })}
      </div>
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
