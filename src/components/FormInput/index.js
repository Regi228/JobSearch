import PropTypes from 'prop-types';

const inputStyles = 'placeholder-blue font-bold w-full h-20 border-blue border-3 py-2 pl-2 sm:pl-6 mb-16 border-solid';

function TextInput({type, name, placeholder, value, onChange}) {
  return (
    <input 
      type={type}
      name={name}
      className={inputStyles}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

TextInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired
}

function FileInput({type, name, placeholder, onChange}) {
  return (
    <input 
      type={type}
      name={name}
      className={inputStyles}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.files[0])}
    />
  )
}

FileInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired
}

function TypeaheadDropdown({type, name, placeholder, value, onChange}) {
  // TODO: State for dropdown open/close
  // TODO: Handler for dropdown open/close change
  return (
    <div className='relative'>
      <input 
        type={type}
        name={name}
        className={inputStyles}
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
  onChange: PropTypes.func.isRequired
}

export default function FormInput({type, name, placeholder, value, onChange}) {
  switch (type) {
    case 'file':
      return <FileInput 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        onChange={onChange} 
      />
    case 'typeahead':
      return <TypeaheadDropdown 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
      />
    default: // type == 'text' or fallback
      return <TextInput 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
      />
  }
}

FormInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array
  ]),
  onChange: PropTypes.func.isRequired
}