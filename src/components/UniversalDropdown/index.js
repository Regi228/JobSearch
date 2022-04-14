import PropTypes from 'prop-types';

export default function UniversalDropdown({ inputStyles, name, choices, currentChosen, handleChange, multiselect }) { 
  return (
    <select 
      className={ inputStyles + 'bg-white' }
      name={ name }
      onChange={ handleChange }
      multiple={ !!multiselect }
      required
    >
      {/* Placeholder Option */}
      <option
        value=''
        selected={ currentChosen === '' }
        disabled={true}
      >
        Choose One...
      </option>
      {/* Generate options from choices */}
      {choices.map( choice => {
        return (
          <option 
            key={ choice }
            value={ choice }
            selected={ choice === currentChosen }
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
  multiselect: PropTypes.bool
}