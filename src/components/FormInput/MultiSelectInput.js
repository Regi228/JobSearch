import PropTypes from 'prop-types'

export default function Dropdown({ name, placeholder, choices, onChange, baseStyles }) {
  console.log('Dropdown.js:', choices, onChange, placeholder);

  return (
    <div 
      id={name}
      className={baseStyles + 'flex items-center'}
    >
      <span 
        className='text-blue'
      >
        {placeholder}
      </span>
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
