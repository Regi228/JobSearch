import PropTypes from 'prop-types';

export default function Dropdown({ choices, handleChoiceClick, color }) {
  const topDistance = color === 'lightGray' ? 'top-20' : 'top-16';
  return (
    <div
      id='dropdown-wrapper'
      className={'absolute w-full border-solid border-2 rounded-b-2xl cursor-pointer border-' + color + ' top-' + topDistance}>
      {choices.map((choice, idx) => {
        return (
          <div
            onClick={() => handleChoiceClick(choice)}
            className={`bg-white w-full px-2 py-1 text-${color === 'lightGray' ? 'medGray' : color} text-md hover:bg-blue hover:text-white ` + color + (idx === choices.length - 1 ? ' rounded-b-xl' : '') }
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
  color: PropTypes.string.isRequired
}