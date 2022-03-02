import PropTypes from 'prop-types';

export default function Dropdown({ choices, handleChoiceClick }) {
  return (
    <div
      id='dropdown-wrapper'
      className='absolute top-20 w-full border-solid border-2 border-lightGray rounded-b-2xl'>
      {choices.map((choice, idx) => {
        return (
          <div
            onClick={() => handleChoiceClick(choice)}
            className={'bg-white w-full px-1 py-1 text-medGray hover:bg-blue hover:text-white' + (idx === choices.length - 1 ? ' rounded-b-xl' : '') }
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
  handleChoiceClick: PropTypes.func.isRequired
}