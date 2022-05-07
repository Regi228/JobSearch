import { useRef } from 'react';
import PropTypes from 'prop-types';

export default function FileInput({type, name, placeholder, value, onChange, baseStyles}) {
  const inputRef = useRef(null);

  function handleKeyDown(e) {
    if ( e.key === ' ' || e.key === 'Enter' ) {
      e.preventDefault();
      inputRef.current.click();
    }
  }

  return (
    <label 
      htmlFor={name} 
      tabIndex='0'
      onKeyDown={handleKeyDown}
      className={'flex items-center cursor-pointer ' + baseStyles}>
      <span className='text-royalBlue'>{value.name ? value.name : placeholder}</span>
      <input 
        className='hidden'
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.files[0])}
        ref={inputRef}
      />
    </label>
  )
}

FileInput.defaultProps = {
  name: '',
  value: {},
}

FileInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  baseStyles: PropTypes.string.isRequired
}