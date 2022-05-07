import PropTypes from 'prop-types';
import { isObject } from 'lodash';

export default function Dropdown({ choices, handleChoiceClick, additionalStyles }) {
  const objectifiedChoices = isObject(choices[0]) ? choices : choices.map(choice => ({
    name: choice,
    id: choice,
  }));
  const { color, textColor } = additionalStyles;

  return (
    <div
      id='dropdown-wrapper'
      className={'absolute z-10 top-full w-full border-solid border-x-2 border-b-2 rounded-b-2xl cursor-pointer border-' + color}>
      {objectifiedChoices.map((choice, index) => {
        const choiceStyles = `bg-white w-full pl-4 pr-2 py-1 text-${textColor} text-md hover:bg-royalBlue hover:text-white ` + color + (index === choices.length - 1 ? ' rounded-b-xl' : ' border-b-2 border-solid border-lightGray');
        return (
          <div
            onClick={() => handleChoiceClick(choice.id)}
            className={choiceStyles}
            key={choice.id}>
            {choice.name}
          </div>
        )
      })}
    </div>
  )
}

Dropdown.defaultProps = {
  additionalStyles: {
    color: 'gray',
    textColor: 'slateGray',
  },
}

Dropdown.propTypes = {
  choices: PropTypes.array.isRequired,
  handleChoiceClick: PropTypes.func.isRequired,
  additionalStyles: PropTypes.objectOf(PropTypes.string)
}