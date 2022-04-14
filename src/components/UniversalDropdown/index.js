import PropTypes from 'prop-types';

export default function UniversalDropdown({ inputStyles, name, choices, currentChosen, handleChange, multiselect, noDefault }) { 
  return (
    <select 
      className={ inputStyles + ' bg-white cursor-pointer' }
      name={ name }
      onChange={ handleChange }
      multiple={ !!multiselect }
      required
    >
      {/* Placeholder Option */}
      { renderPlaceholder(noDefault, currentChosen) }
      {/* Generate options from choices */}
      {choices.map( choice => {
        return (
          <option 
            key={ choice }
            value={ choice }
            selected={ choice === currentChosen }
            className='text-h6'
          >
            { choice }
          </option>
        )
      })}
    </select>
  )
}

UniversalDropdown.propTypes = {
  inputStyles: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  choices: PropTypes.array.isRequired,
  currentChosen: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  multiselect: PropTypes.bool,
  noDefault: PropTypes.bool
}

function renderPlaceholder(noDefault, currentChosen) {
  if (noDefault) {
    return null;
  }
  return (
    <option
      value=''
      selected={ currentChosen === '' }
      disabled={true}
    >
      Choose One...
    </option>
  )
}