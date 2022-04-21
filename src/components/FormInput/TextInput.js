import PropTypes from 'prop-types';

export default function TextInput({type, name, placeholder, value, onChange, baseStyles}) {
  function handleChange(e) {
    onChange(name, e.target.value);
  }
  return (
    <input 
      type={type}
      name={name}
      className={baseStyles}
      placeholder={placeholder}
      value={value || undefined}
      onChange={onChange ? handleChange : null}
    />
  )
}

TextInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func,
  baseStyles: PropTypes.string.isRequired
}