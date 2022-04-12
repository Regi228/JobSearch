import { useState, useEffect } from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import PhoneInput from 'react-phone-number-input/input'
import AuthService from '../../services/auth';
import { getCandidateById, updateCandidate } from '../../services/API';

Modal.setAppElement('#root');

export default function ApplyModal({ isOpen, setIsOpen, jobId }) {
  const { user_id } = AuthService.getProfile();
  const [originalObject, setOriginalObject] = useState({});
  const [applicationObject, setApplicationObject] = useState(defaultState);
  const [useExistingResume, setUseExistingResume] = useState(false);

  useEffect(async () => { // TODO: ENHANCEMENT: Store all profile data in JWT, no need for fetch call then
    try {
      const profileFromAPI = await getCandidateById(user_id);
      const mockExtendedCandidateData = {
        ethnicity: 'White/Caucasian',
        workAuthorized: 'Yes',
        disabilities: ''
      }
      if ( mockExtendedCandidateData.willRelocate === 'true' ) {
        mockExtendedCandidateData.willRelocate = 'Yes';
      } else {
        mockExtendedCandidateData.willRelocate = 'No';
      }
      if ( profileFromAPI.customInt6 === 'true' ) {
        mockExtendedCandidateData.locatedInUS = 'Yes';
      } else {
        mockExtendedCandidateData.locatedInUS = 'No';
      }
      // If resume exists, select "Use Existing Resume" checkbox by default
      if ( profileFromAPI.resume ) {
        setUseExistingResume(true);
      }
      const stateObject = { 
        ...applicationObject,
        ...profileFromAPI, 
        ...mockExtendedCandidateData,
      };

      setOriginalObject(stateObject);
      setApplicationObject(stateObject);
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

  function handleSubmit(e) {
    e.preventDefault();
    // Check if any values have changed, update user with new values if so
    const valuesToUpdate = {};
    for ( let key in applicationObject ) {
      if ( applicationObject[key] !== originalObject[key] ) {
        valuesToUpdate[key] = applicationObject[key];
      }
    }
    if ( Object.keys(valuesToUpdate).length > 0 ) {
      console.log('Updating user with new values:', valuesToUpdate);
      updateCandidate(valuesToUpdate) // Using .then vs await since the response isn't needed for functionality, no need to wait for it
        .then(res => console.log('Updated user: ', res));
    }
    // Format object for API
    const formattedObject = { ...applicationObject };
    console.log('object at submit: ', applicationObject);
    // Adjust relocation property to correct format
    if ( formattedObject.willRelocate === 'Yes' ) {
      formattedObject.willRelocate = 'true';
    } else {
      formattedObject.willRelocate = 'false';
    }
    // Adjust locatedInUS property to correct format and name
    if ( formattedObject.locatedInUS === 'Yes' ) {
      formattedObject.customInt6 = 'true';
    } else {
      formattedObject.customInt6 = 'false';
    }
    delete formattedObject.workAuthorized;
    // TODO: Format disabilities
    if ( !useExistingResume ) {
      // TODO: API: Upload resume
      formattedObject.resume = applicationObject.newResume.file;
    }
    delete formattedObject.newResume;

    console.log('formatted Object: ', formattedObject);
  }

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
          <form 
            className='flex flex-col items-center px-10 mt-10'
            onSubmit={handleSubmit}
          >
            <div className='flex justify-around w-full pb-20'>
              <div>
                <p className='text-h6 text-blue font-semibold mt-6 mb-2'>Personal</p>
                <p className='text-h6 text-blue font-semibold mb-2'>Info</p>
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
                    required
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
                    required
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
                    onChange={handlePhoneInputChange}
                    required/>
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
                <label htmlFor='newResume'>
                  <p className={labelStyles}>Resume</p>
                  { renderUseExistingResumeCheckbox( useExistingResume, setUseExistingResume) }
                  <input
                    type='file'
                    name='newResume'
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
                <label htmlFor='workAuthorized'>
                  <p className={labelStyles}>Authorized to work in U.S.</p>
                  <BetterDropdown
                    name='workAuthorized'
                    choices={ [ 'Yes', 'No' ] }
                    currentChosen={ applicationObject.workAuthorized }
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='locatedInUS'>
                  <p className={labelStyles}>Located in U.S.</p>
                  <BetterDropdown
                    name='locatedInUS'
                    choices={ [ 'Yes', 'No' ] }
                    currentChosen={ applicationObject.locatedInUS }
                    handleChange={ handleInputChange }
                    inputStyles={ inputStyles }
                  />
                </label>
                <label htmlFor='veteran'>
                  <p className={labelStyles}>U.S. Veteran</p>
                  <BetterDropdown
                    name='veteran'
                    choices={ [ 'Prefer Not To Answer', 'Yes', 'No' ] }
                    currentChosen={ applicationObject.veteran }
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
              className='w-80 text-lg bg-blue font-semibold text-white rounded-2xl px-4 py-4 mt-2 font-spaceGrotesk'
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
      required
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
  newResume: {},
  ethnicity: 'Prefer Not To Answer',
  gender: 'Prefer Not To Answer',
  locatedInUS: '',
  workAuthorized: '',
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
      className='mt-3 mb-4 flex items-center'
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