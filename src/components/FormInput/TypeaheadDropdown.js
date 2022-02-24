import PropTypes from 'prop-types';

export default function TypeaheadDropdown({type, name, placeholder, value, onChange, baseStyles}) {
  // TODO: State for dropdown open/close
  // TODO: Handler for dropdown open/close change
  return (
    <div className='relative'>
      <input 
        type={type}
        name={name}
        className={baseStyles}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {/* <div className='absolute top-0 left-0 w-full h-full bg-white border-solid border-blue border-2 rounded-lg shadow-lg z-10'></div> */}
    </div>
  )
}

TypeaheadDropdown.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}
