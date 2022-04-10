import Dropdown from '../../FormInput/Dropdown';
import PropTypes from 'prop-types';
import { expertises as expertiseChoices } from '../../../utils/skillHierarchyMap';

export default function EditExpertiseForm({ expertise, handleChange }) {
  function onChange(inputName, newValue) {
    // Handle change expects event object, make fake one
    const fakeEvent = {
      target: {
        name: inputName,
        value: newValue,
      },
    };
    handleChange(fakeEvent);
  }

  const inputHeight = 'h-24 ';
  const baseStyles = 'w-100 xs:w-120 sm:w-140 border-lightGray border-2 border-solid rounded-2xl p-4 xs:text-lg ' + inputHeight;
  return (
    <>
      <Dropdown
        name='expertise'
        choices={expertiseChoices}
        currentChosen={expertise}
        onChange={onChange}
        placeholder='Change Expertise'
        type='single-select'
        baseStyles={baseStyles}
        inputHeight={inputHeight}
      />
    </>
  )
}

EditExpertiseForm.propTypes = {
  expertise: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
}