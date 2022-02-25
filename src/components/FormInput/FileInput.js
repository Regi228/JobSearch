import PropTypes from 'prop-types';

export default function FileInput({type, name, placeholder, value, onChange, baseStyles}) {
  console.log(value.name);
  return (
    <label 
      htmlFor={name} 
      className={'flex items-center cursor-pointer ' + baseStyles}>
      <span className='text-blue'>{value.name ? value.name : placeholder}</span>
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
  value: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}