import PropTypes from 'prop-types';
import TextInput from './TextInput';
import FileInput from './FileInput';
import Dropdown from './Dropdown';
import TypeaheadDropdown from './TypeaheadDropdown';

const inputStyles = 'placeholder-blue text-sm font-bold w-full h-20 border-blue border-3 py-2 pl-2 sm:pl-6 mb-16 border-solid ';
export default function FormInput({type, name, placeholder, value, onChange, choices}) {
  switch (type) {
    case 'file':
      return <FileInput 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
        baseStyles={inputStyles}
      />
    case 'single-select': // fall through
    case 'multi-select':
      return <Dropdown
        type={type}
        name={name}
        placeholder={placeholder}
        currentChosen={value}
        onChange={onChange}
        choices={choices}
        baseStyles={inputStyles}
      />
    case 'typeahead':
      return <TypeaheadDropdown 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
        // TODO: choices={choices}
        baseStyles={inputStyles}
      />
    case 'password': // fall through to default
    default: // type == 'text' || 'password'
      return <TextInput 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
        baseStyles={inputStyles}
      />
  }
}

FormInput.propTypes = {
  type: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array,
    PropTypes.object
  ]),
  onChange: PropTypes.func.isRequired,
  choices: PropTypes.array
}