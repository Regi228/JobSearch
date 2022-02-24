import PropTypes from 'prop-types';

export default function FileInput({type, name, placeholder, onChange, baseStyles}) {
  return (
    <label 
      htmlFor={name} 
      className={'flex items-center ' + baseStyles}>
      <span className='text-blue'>{placeholder}</span>
      <input 
        className='hidden'
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.files[0])}
      />
    </label>
  )
}

FileInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}