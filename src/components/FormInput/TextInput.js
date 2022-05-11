import PropTypes from 'prop-types';

export default function TextInput({type, name, placeholder, label, value, required, onChange, baseStyles}) {
  function handleChange(e) {
    onChange(name, e.target.value);
  }

  return (
    <div className='w-full'>
      { renderLabel( label, required, name ) }
      <input 
        id={ name }
        type={ type }
        name={ name }
        className={ baseStyles }
        placeholder={ placeholder || '' }
        value={ value || undefined }
        onChange={ onChange ? handleChange : null }
      />
    </div>
  )
}

TextInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.string,
  required: PropTypes.bool,
  onChange: PropTypes.func,
  baseStyles: PropTypes.string.isRequired
}

function renderLabel( label, required, name ) {
  if ( !label ) {
    return null;
  }

  const labelString = label && required ? `${label} *` : label;
  return (
    <label
      className='block text-textBlack mb-2.5'
      htmlFor={ name }
    >
      {labelString}
    </label>
  )
}