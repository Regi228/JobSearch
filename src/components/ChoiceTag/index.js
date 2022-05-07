import PropTypes from 'prop-types';

export default function ChoiceTag({ label, isActive, handleClick }) {
  let choiceStyles = 'inline-block px-4 py-2 m-1 rounded-2xl cursor-pointer ';
  // Add active styles if active, otherwise add inactive styles
  isActive ? choiceStyles += 'bg-royalBlue text-white hover:bg-rose-500 ' : choiceStyles += 'bg-gray text-white';

  return (
    <div 
      key={label + '-container'}
      className={'multi-select-choice ' + choiceStyles}
      onClick={() => handleClick(label)}
    >
      <span className='multi-select-choice'>{label}</span>
    </div>
  )
}

ChoiceTag.propTypes = {
  label: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  handleClick: PropTypes.func.isRequired
}