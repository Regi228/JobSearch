import PropTypes from 'prop-types';

export default function Dropdown({ choices, handleChoiceClick, additionalStyles }) {
  const { color, textColor } = additionalStyles;
  return (
    <div
      id='dropdown-wrapper'
      className={'absolute z-10 top-20 w-full border-solid border-2 rounded-b-2xl cursor-pointer border-' + color}>
      {choices.map((choice, index) => {
        return (
          <div
            onClick={() => handleChoiceClick(choice)}
            className={`bg-white w-full px-2 py-1 text-${textColor} text-md hover:bg-blue hover:text-white ` + color + (index === choices.length - 1 ? ' rounded-b-xl' : '') }
            key={choice}>
            {choice}
          </div>
        )
      })}
    </div>
  )
}

Dropdown.propTypes = {
  choices: PropTypes.array.isRequired,
  handleChoiceClick: PropTypes.func.isRequired,
  additionalStyles: PropTypes.objectOf(PropTypes.string)
}