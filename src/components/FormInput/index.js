import PropTypes from 'prop-types';
import TextInput from './TextInput';
import FileInput from './FileInput';
import SignupAccessibleDropdown from '../SignupAccessibleDropdown';
import TypeaheadDropdown from './TypeaheadDropdown';

const inputStyles = 'placeholder-textBlack text-sm bg-gray-bg w-full py-2 pl-2 vw-640:pl-6 mb-16 border border-solid rounded-md ';
const inputHeight = 'h-24 '; // Separated from other styles to easily read and manipulate for dropdowns
const regularBorder = 'border-gray ';
const errorBorder = 'border-rose-500 ';
export default function FormInput(props) {
  const {
    type,
    dropdownType,
    name,
    label,
    placeholder,
    value,
    required,
    onChange,
    choices,
    choiceObject,
    error,
  } = props;

  const componentStyles = inputStyles + (error ? errorBorder : regularBorder);
  const dropdownStyles = inputStyles + ' overflow-y-auto '
  switch (type) {
    case 'file':
      return <FileInput
        type={type}
        name={name}
        label={label}
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={onChange}
        baseStyles={componentStyles + inputHeight}
      />
    case 'single-select': // fall through
    case 'multi-select':
      return <SignupAccessibleDropdown
        type={type}
        name={name}
        label={label}
        placeholder={placeholder}
        currentChosen={value}
        required={required}
        onChange={onChange}
        choices={choices}
        choiceObject={choiceObject}
        baseStyles={dropdownStyles}
        inputHeight={inputHeight}
      />
    case 'typeahead':
      return <TypeaheadDropdown
        type={type}
        dropdownType={dropdownType}
        name={name}
        label={label}
        placeholder={placeholder}
        currentChosen={value}
        required={required}
        onChange={onChange}
        choices={choices}
        baseStyles={componentStyles}
        inputHeight={inputHeight}
      />
    case 'password': // fall through to default
    default: // type == 'text' || 'password'
      return <TextInput
        type={type}
        name={name}
        label={label}
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={onChange}
        baseStyles={componentStyles + inputHeight}
      />
  }
}

FormInput.propTypes = {
  type: PropTypes.string.isRequired,
  dropdownType: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array,
    PropTypes.object
  ]),
  required: PropTypes.bool,
  onChange: PropTypes.func,
  choices: PropTypes.array,
  choiceObject: PropTypes.object,
  error: PropTypes.bool
}