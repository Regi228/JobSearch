import PropTypes from 'prop-types';

export default function TextInput({type, name, placeholder, value, onChange, baseStyles}) {
  return (
    <input 
      type={type}
      name={name}
      className={baseStyles}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
    />
  )
}

TextInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}