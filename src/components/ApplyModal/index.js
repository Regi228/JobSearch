import { useState, useEffect } from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import Dropdown from '../FormInput/Dropdown';
import AuthService from '../../services/auth';
import { getCandidateById } from '../../services/API';

Modal.setAppElement('#root');

export default function ApplyModal({ isOpen, setIsOpen, jobId }) {
  const { user_id } = AuthService.getProfile();
  const [userProfile, setUserProfile] = useState({});
  userProfile;

  useEffect(async () => { // TODO: ENHANCEMENT: Store all profile data in JWT, no need for fetch call then
    try {
      const profileFromAPI = await getCandidateById(user_id);
      console.log('profileFromAPI', profileFromAPI);
      setUserProfile(profileFromAPI);
    } catch(e) {
      console.log('error', e);
    }
  }, []);

  function toggleModal() {
    setIsOpen(isOpen => !isOpen);
  }
  
  const labelStyles = 'text-xl text-blue font-semibold font-spaceGrotesk ';
  const inputStyles = 'w-80 text-md border-2 border-solid border-lightGray rounded-2xl px-4 py-2 mt-2 ';
  const inputHeight = 'h-16 ';
  const marginBottom = 'mb-4 ';
  jobId;
  return (
    <Modal
      id='apply_modal'
      isOpen={isOpen}
      className='w-150 bg-white border-lightGray border-2 border-solid rounded-2xl absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 py-10 '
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
        <form className='flex flex-col items-center px-10 mt-10'>
          <label htmlFor='phone'>
            <p className={labelStyles}>Phone</p>
            <input
              type='text'
              name='phone'
              id='phone'
              placeholder='(555) 555-5555'
              className={inputStyles}
            />
          </label>
          <p className='text-lg font-semibold mt-6'>Voluntary Self-Identification</p>
          <label htmlFor='race'>
            <p className={labelStyles}>Race</p>
            <Dropdown
              type='single-select'
              name='race'
              id='race'
              choices={['a', 'b', 'c']}
              currentChosen={['a']}
              inputHeight={inputHeight}
              marginBottom={marginBottom}
              baseStyles={inputStyles}
            />
          </label>
          <label htmlFor='gender'>
            <p className={labelStyles}>Gender</p>
            <Dropdown
              type='single-select'
              name='gender'
              id='gender'
              choices={['a', 'b', 'c']}
              currentChosen={['a']}
              inputHeight={inputHeight}
              marginBottom={marginBottom}
              baseStyles={inputStyles}
            />
          </label>
          <label htmlFor='citizen'>
            <p className={labelStyles}>US Citizen</p>
            <Dropdown
              type='single-select'
              name='citizen'
              id='citizen'
              choices={['a', 'b', 'c']}
              currentChosen={['a']}
              inputHeight={inputHeight}
              marginBottom={marginBottom}
              baseStyles={inputStyles}
            />
          </label>
          <label htmlFor='disability'>
            <p className={labelStyles}>Disabilities</p>
            <Dropdown
              type='single-select'
              name='disability'
              id='disability'
              choices={['a', 'b', 'c']}
              currentChosen={['a']}
              inputHeight={inputHeight}
              marginBottom={marginBottom}
              baseStyles={inputStyles}
            />
          </label>
          <button
            type='submit'
            className='w-80 text-md border-2 border-solid border-lightGray rounded-2xl px-4 py-2 mt-2'
          >
            Send
          </button>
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