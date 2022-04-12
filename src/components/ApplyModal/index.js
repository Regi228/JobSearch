import { useState, useEffect } from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import PhoneInput from 'react-phone-number-input/input'
import AuthService from '../../services/auth';
import { getCandidateById } from '../../services/API';

Modal.setAppElement('#root');

export default function ApplyModal({ isOpen, setIsOpen, jobId }) {
  const { user_id } = AuthService.getProfile();
  const [applicationObject, setApplicationObject] = useState(defaultState);
  const [useExistingResume, setUseExistingResume] = useState(false);

  useEffect(async () => { // TODO: ENHANCEMENT: Store all profile data in JWT, no need for fetch call then
    try {
      const profileFromAPI = await getCandidateById(user_id);
      const mockExtendedCandidateData = {
        phone: '572-455-6846',
        race: 'White/Caucasian',
        gender: 'Decline',
        USworkAuth: 'Yes',
        disabilities: ''
      }
      if ( mockExtendedCandidateData.willRelocate === 'true' ) {
        mockExtendedCandidateData.willRelocate = 'Yes';
      } else {
        mockExtendedCandidateData.willRelocate = 'No';
      }
      // If resume exists, select "Use Existing Resume" checkbox by default
      if ( profileFromAPI.resume ) {
        setUseExistingResume(true);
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

  useEffect(() => {
    if ( isOpen ) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [ isOpen ]);

  function toggleModal() {
    setIsOpen(isOpen => !isOpen);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setApplicationObject({ ...applicationObject, [name]: value });
  }

  function handlePhoneInputChange(value) {
    setApplicationObject({ ...applicationObject, phone: value });
  }
  
  const labelStyles = 'text-lg font-semibold font-spaceGrotesk mt-4 ';
  const inputStyles = 'block w-90 h-16 text-md border-2 border-solid border-lightGray rounded-2xl px-4 py-2 mt-2 cursor-pointer disabled:bg-lightGray disabled:cursor-not-allowed ';
  jobId;
  console.log('applicationObject: ', applicationObject);
  // Don't allow user to list disabilities if they didn't chose to disclose them
  const disableDisabilityTextInput = applicationObject.disabilityChoice !== 'Yes (list below)';
  return (
    <Modal
      id='apply_modal'
      isOpen={isOpen}
      className='w-300 h-80% bg-white overflow-y-hidden border-lightGray border-2 border-solid rounded-2xl absolute relative top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 '
      closeTimeoutMS={150}
      contentLabel='Job Apply Form'
      shouldCloseOnOverlayClick={true}
      onRequestClose={toggleModal}
      aria={{
        labelledby: 'heading',
        describedby: 'fulldescription'
      }}>
      <div className='h-full scrollbar-minimal overflow-y-scroll py-10'>
        <button 
          onClick={toggleModal}
          className='absolute top-0 right-4 p-4 text-h6 font-bold text-lightGray hover:text-lightGray-hover cursor-pointer'
        >
        X
        </button>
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
                  <PhoneInput
                    country="US"
                    name='phone'
                    international
                    withCountryCallingCode
                    className={inputStyles}
                    value={applicationObject.phone}
                    onChange={handlePhoneInputChange}/>
                </label>
                <label htmlFor='willRelocate'>
                  <p className={labelStyles}>Willing to Relocate?</p>
                  <BetterDropdown
                    name='willRelocate'
                    choices={['Yes', 'No']}
                    currentChosen={applicationObject.willRelocate}
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='referral'>
                  <p className={labelStyles}>Referred By</p>
                  <BetterDropdown
                    name='referral'
                    choices={jobReferralChoices}
                    currentChosen={applicationObject.referral}
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='resume'>
                  <p className={labelStyles}>Resume</p>
                  { renderUseExistingResumeCheckbox( useExistingResume, setUseExistingResume) }
                  <input
                    type='file'
                    name='resume'
                    placeholder='Resume'
                    className={inputStyles}
                    handleChange={ handleInputChange }
                    disabled={ useExistingResume }
                  />
                </label>
              </div>
              <div>
                <p className='text-h6 text-blue font-semibold mt-6'>Voluntary</p>
                <p className='text-h6 text-blue font-semibold mb-3'>Self-Identification</p>
                <label htmlFor='ethnicity'>
                  <p className={labelStyles}>Race / Ethnicity</p>
                  <BetterDropdown
                    name='ethnicity'
                    choices={ ethnicityChoices }
                    currentChosen={ applicationObject.ethnicity }
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='gender'>
                  <p className={labelStyles}>Gender</p>
                  <BetterDropdown
                    name='gender'
                    choices={ [ 'Prefer Not To Answer', 'Male', 'Female', 'Non-Binary', 'Other' ] }
                    currentChosen={ applicationObject.gender }
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='customInt6'>
                  <p className={labelStyles}>Authorized to work in U.S.</p>
                  <BetterDropdown
                    name='customInt6'
                    choices={ [ 'Yes', 'No' ] }
                    currentChosen={ applicationObject.customInt6 }
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='customInt6'>
                  <p className={labelStyles}>U.S. Veteran</p>
                  <BetterDropdown
                    name='customInt6'
                    choices={ [ 'Prefer Not To Answer', 'Yes', 'No' ] }
                    currentChosen={ applicationObject.customInt6 }
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='disabilityChoice'>
                  <p className={labelStyles}>Disabilities</p>
                  <BetterDropdown
                    name='disabilityChoice'
                    choices={ [ 'Prefer Not To Answer', 'Yes (list below)', 'None' ] }
                    currentChosen={ applicationObject.disabilityChoice }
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

const ethnicityChoices = [
  'Prefer Not To Answer',
  'American Indian/Alaskan Native',
  'Asian',
  'Black or African American',
  'Hispanic or Latino',
  'Pacific Islander',
  'White',
  'Two or More Races'
]

const defaultState = {
  firstname: '',
  lastname: '',
  phone: '',
  willRelocate: 'Yes',
  referral: '',
  resume: '',
  race: 'Prefer Not To Answer',
  gender: 'Prefer Not To Answer',
  USworkAuth: '',
  disabilityChoice: 'Prefer Not To Answer',
  disabilities: ''
}

function renderUseExistingResumeCheckbox(useExistingResume, setUseExistingResume) {
  function handleChange(e) {
    setUseExistingResume(e.target.checked);
  }
  return (
    <label 
      htmlFor='useExistingResume'
      className='flex items-center'
    >
      <input
        type='checkbox'
        name='useExistingResume'
        className='h-8 w-8 ml-2'
        checked={ useExistingResume }
        onChange={ handleChange }
      />
      <p className='text-md ml-2'>Use existing resume</p>
    </label>
  )
}