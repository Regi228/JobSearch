import PropTypes from 'prop-types';
import TextInput from './TextInput';
import FileInput from './FileInput';
import Dropdown from './Dropdown';
import TypeaheadDropdown from './TypeaheadDropdown';

const inputStyles = 'placeholder-blue text-sm font-bold w-full max-w-140 h-20 py-2 pl-2 sm:pl-6 mb-16 border-3 border-solid ';
const regularBorder = 'border-blue ';
const errorBorder = 'border-rose-500 ';
export default function FormInput({type, name, placeholder, value, onChange, choices, error}) {
  const componentStyles = inputStyles + (error ? errorBorder : regularBorder);
  switch (type) {
    case 'file':
      return <FileInput 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
        baseStyles={componentStyles}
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
        baseStyles={componentStyles}
      />
    case 'typeahead':
      return <TypeaheadDropdown 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        currentChosen={value}
        onChange={onChange} 
        choices={choices}
        baseStyles={componentStyles}
      />
    case 'password': // fall through to default
    default: // type == 'text' || 'password'
      return <TextInput 
        type={type} 
        name={name} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
        baseStyles={componentStyles}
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
  choices: PropTypes.array,
  error: PropTypes.bool
}