import PropTypes from 'prop-types';

export default function FileInput({type, name, placeholder, onChange, baseStyles}) {
  return (
    <input 
      type={type}
      name={name}
      className={baseStyles}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.files[0])}
    />
  )
}

FileInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}