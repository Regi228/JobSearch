import Modal from 'react-modal';
import PropTypes from 'prop-types';

Modal.setAppElement('#root');

export default function ApplyModal({ isOpen, setIsOpen, jobId }) {
  function toggleModal() {
    setIsOpen(isOpen => !isOpen);
  }
  
  jobId;
  return (
    <Modal
      id='apply_modal'
      isOpen={isOpen}
      className='w-150 h-240 bg-white border-lightGray border-2 border-solid rounded-2xl absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 p-4 '
      closeTimeoutMS={150}
      contentLabel='Job Apply Form'
      shouldCloseOnOverlayClick={true}
      onRequestClose={toggleModal}
      aria={{
        labelledby: 'heading',
        describedby: 'fulldescription'
      }}>
      <h2 
        id='heading'
        className='text-h2 text-blue font-bold font-spaceGrotesk text-center'  
      >Apply</h2>
      <div 
        id='fulldescription' 
        tabIndex='0' 
        role='document'
      >
        <form className='flex flex-col px-16 mt-10'>
          <label htmlFor='phone'>
            <p className='text-xl text-blue font-semibold font-spaceGrotesk'>Phone</p>
            <input
              type='text'
              name='phone'
              id='phone'
              placeholder='(555) 555-5555'
              className='w-80 text-md border-2 border-solid border-lightGray rounded-2xl px-4 py-2 mt-2'
            />
          </label>
        </form>
      </div>
    </Modal>
  );
}

ApplyModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  setIsOpen: PropTypes.func.isRequired,
  jobId: PropTypes.string.isRequired
}