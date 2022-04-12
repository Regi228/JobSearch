import { useState, useEffect } from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import Dropdown from '../FormInput/Dropdown';
import AuthService from '../../services/auth';
import { getCandidateById } from '../../services/API';

Modal.setAppElement('#root');

export default function ApplyModal({ isOpen, setIsOpen, jobId }) {
  const { user_id } = AuthService.getProfile();
  const [applicationObject, setApplicationObject] = useState(defaultState);

  useEffect(async () => { // TODO: ENHANCEMENT: Store all profile data in JWT, no need for fetch call then
    try {
      const profileFromAPI = await getCandidateById(user_id);
      const mockExtendedCandidateData = {
        phone: '572-455-6846',
        willingToRelocate: 'true',
        race: 'White/Caucasian',
        gender: 'Decline',
        citizen: 'Yes',
        disabilities: ''
      }
      if ( mockExtendedCandidateData.willingToRelocate === 'true' ) {
        mockExtendedCandidateData.willingToRelocate = 'Yes';
      } else {
        mockExtendedCandidateData.willingToRelocate = 'No';
      }
      setApplicationObject({ 
        ...applicationObject,
        ...profileFromAPI, 
        ...mockExtendedCandidateData,
      });
    } catch(e) {
      console.log('error', e);
    }
  }, []);

  function toggleModal() {
    setIsOpen(isOpen => !isOpen);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setApplicationObject({ ...applicationObject, [name]: value });
  }
  
  const labelStyles = 'text-xl font-semibold font-spaceGrotesk ';
  const inputStyles = 'block w-80 text-md border-2 border-solid border-lightGray rounded-2xl px-4 py-2 mt-2 disabled:bg-lightGray disabled:cursor-not-allowed ';
  const inputHeight = 'h-16 ';
  const marginBottom = 'mb-4 ';
  jobId;
  console.log('applicationObject: ', applicationObject);
  // Don't allow user to list disabilities if they didn't chose to disclose them
  const disableDisabilityTextInput = applicationObject.disabilityChoice !== 'Yes (list below)';
  return (
    <Modal
      id='apply_modal'
      isOpen={isOpen}
      className='w-300 bg-white border-lightGray border-2 border-solid rounded-2xl absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 py-10 '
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
          <div className='flex justify-evenly w-full pb-20'>
            <div>
              <p className='text-h6 text-blue font-semibold mt-6 mb-2'>Info</p>
              <label htmlFor='firstname'>
                <p className={labelStyles}>First Name</p>
                <input
                  type='text'
                  name='firstname'
                  id='firstname'
                  placeholder='First Name'
                  value={applicationObject.firstname}
                  onChange={handleInputChange}
                  className={inputStyles}
                />
              </label>
              <label htmlFor='lastname'>
                <p className={labelStyles}>Last Name</p>
                <input
                  type='text'
                  name='lastname'
                  id='lastname'
                  placeholder='Last Name'
                  value={applicationObject.lastname}
                  onChange={handleInputChange}
                  className={inputStyles}
                />
              </label>
              <label htmlFor='phone'>
                <p className={labelStyles}>Phone</p>
                <input
                  type='text'
                  name='phone'
                  id='phone'
                  placeholder='(555) 555-5555'
                  value={applicationObject.phone}
                  onChange={handleInputChange}
                  className={inputStyles}
                />
              </label>
              <label htmlFor='referral'>
                <p className={labelStyles}>Referred By</p>
                <Dropdown
                  type='single-select'
                  name='referral'
                  id='referral'
                  placeholder='Choose One...'
                  choices={jobReferralChoices}
                  currentChosen={applicationObject.referral}
                  inputHeight={inputHeight}
                  marginBottom='mb-0'
                  baseStyles={inputStyles}
                />
              </label>
              <label htmlFor='willingToRelocate'>
                <p className={labelStyles}>Can Relocate?</p>
                <Dropdown
                  type='single-select'
                  name='race'
                  id='race'
                  choices={['Yes', 'No']}
                  currentChosen={applicationObject.willingToRelocate}
                  inputHeight={inputHeight}
                  marginBottom='mb-0'
                  baseStyles={inputStyles}
                />
              </label>
            </div>
            <div>
              <p className='text-h6 text-blue font-semibold mt-6'>Voluntary</p>
              <p className='text-h6 text-blue font-semibold mb-3'>Self-Identification</p>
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
              <label htmlFor='disabilityChoice'>
                <p className={labelStyles}>Disabilities</p>
                <BetterDropdown
                  name='disabilityChoice'
                  choices={ [ 'Yes (list below)', 'None', 'Decline to Answer'] }
                  currentChosen={ '' }
                  handleChange={ handleInputChange }
                  inputStyles={ inputStyles }
                />
              </label>
              <label htmlFor='disabilities'>
                <input
                  type='text'
                  name='disabilities'
                  id='disabilities'
                  placeholder='List Disabilities Here'
                  value={applicationObject.disabilities}
                  onChange={handleInputChange}
                  className={inputStyles}
                  disabled={disableDisabilityTextInput}
                />
              </label>
            </div>
          </div>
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

function BetterDropdown({ inputStyles, name, choices, currentChosen, handleChange, multiselect }) { 
  return (
    <select 
      className={ inputStyles + 'bg-white' }
      name={ name }
      onChange={ handleChange }
      multiple={ !!multiselect }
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

BetterDropdown.propTypes = {
  inputStyles: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  choices: PropTypes.array.isRequired,
  currentChosen: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  multiselect: PropTypes.bool
}

const jobReferralChoices = [
  'LinkedIn',
  'Indeed',
  'Google',
  'Friend',
  'Other',
];

const defaultState = {
  firstname: '',
  lastname: '',
  phone: '',
  willingToRelocate: 'Yes',
  referral: jobReferralChoices[0],
  resumeFile: '',
  race: '',
  gender: '',
  citizen: '',
  disabilityChoice: '',
  disabilities: ''
}