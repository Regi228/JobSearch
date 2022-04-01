import PropTypes from 'prop-types';
import { MdAddCircle } from 'react-icons/md';

export default function AddButton({ entity, handleClick }) {
  function handleButtonClick() {
    handleClick(entity);
  }
  return (
    <button 
      className='w-110 h-40 bg-blue rounded-2xl flex items-center px-6'
      onClick={handleButtonClick}
    >
      <MdAddCircle className='w-24 h-24 fill-white mr-8' />
      <span className='text-white text-xl font-bold font-spaceGrotesk'>Add {entity}</span>
    </button>
  )
}

AddButton.propTypes = {
  entity: PropTypes.string.isRequired,
  handleClick: PropTypes.func.isRequired,
}