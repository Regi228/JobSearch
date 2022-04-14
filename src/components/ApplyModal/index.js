import { useState, useEffect } from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import PhoneInput from 'react-phone-number-input/input'
import { MdCheckCircle } from 'react-icons/md';
import LoadingSpinner from '../LoadingSpinner';
import AuthService from '../../services/auth';
import { getCandidateById, applyToJob } from '../../services/API';
import { ethnicityMap, genderMap, veteranStatusMap, disabilityMap } from '../../utils/dbFieldMapping';
import { formatApplicationObject, updateCandidateIfNeeded } from './utils';

Modal.setAppElement('#root');

const ethnicityChoices = Object.values(ethnicityMap);
const genderChoices = Object.values(genderMap);
const veteranStatusChoices = Object.values(veteranStatusMap);
const disabilityChoices = Object.values(disabilityMap);

export default function ApplyModal({ isOpen, setIsOpen, jobId }) {
  const { user_id } = AuthService.getProfile();
  const [originalObject, setOriginalObject] = useState({});
  const [applicationObject, setApplicationObject] = useState(defaultState);
  const [useExistingResume, setUseExistingResume] = useState(false);
  const [submissionObject, setSubmissionObject] = useState({
    loading: false,
    success: false,
  });

  useEffect(async () => { // TODO: ENHANCEMENT: Store all profile data in JWT, no need for fetch call then
    if ( isOpen ) {
      document.body.style.overflow = 'hidden';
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
        // Turn API IDs into appropriate values
        profileFromAPI.ethnicity = ethnicityMap[profileFromAPI.ethnicity];
        profileFromAPI.gender = genderMap[profileFromAPI.gender];
        profileFromAPI.disability = disabilityMap[profileFromAPI.disability];
        profileFromAPI.veteran = veteranStatusMap[profileFromAPI.veteran];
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
        setApplicationObject({ ...stateObject, loading: false });
      } catch(e) {
        console.log('error', e);
      }
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [ isOpen ]);

  useEffect(async () => {
    if ( submissionObject.loading ) {
      const result = await submitData();
      console.log('result: ', result);
      setSubmissionObject({
        loading: false,
        success: result,
      });
    }
  }, [submissionObject.loading])

  function handleSubmit(e) {
    e.preventDefault();
    setSubmissionObject({ loading: true });
  }

  async function submitData() {
    // Format object for API
    const formattedObject = await formatApplicationObject(applicationObject, useExistingResume);
    // Check if any values have changed, update user with new values if so
    updateCandidateIfNeeded(formattedObject, originalObject);

    console.log('jobId: ', jobId);
    console.log('candidateId: ', formattedObject.id);
    const result = await applyToJob(jobId, formattedObject.id);
    return result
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

  function handleFileInputChange(e) {
    const { name, files } = e.target;
    setApplicationObject({ ...applicationObject, [name]: files[0] });
  }
  
  const labelStyles = 'text-lg font-semibold font-spaceGrotesk mt-4 ';
  const inputStyles = 'block w-90 h-16 text-md border-2 border-solid border-lightGray rounded-2xl px-4 py-2 mt-2 cursor-pointer disabled:bg-lightGray disabled:cursor-not-allowed ';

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
      {
        isOpen && applicationObject.loading ?
          <LoadingSpinner />
          :
          (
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
              >
                Apply
              </h2>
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
                      <p className='text-h6 text-blue font-semibold mt-6'>Personal</p>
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
                          onChange={ handleFileInputChange }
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
                          choices={ genderChoices }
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
                          choices={ veteranStatusChoices }
                          currentChosen={ applicationObject.veteran }
                          handleChange={ handleInputChange }
                          inputStyles={ inputStyles }
                        />
                      </label>
                      <label htmlFor='disability'>
                        <p className={labelStyles}>Disabilities</p>
                        <BetterDropdown
                          name='disability'
                          choices={ disabilityChoices }
                          currentChosen={ applicationObject.disability }
                          handleChange={ handleInputChange }
                          inputStyles={ inputStyles }
                        />
                      </label>
                    </div>
                  </div>
                  { renderButtonOrLoading(submissionObject, 'Send', 'w-80 text-lg bg-blue font-semibold text-white rounded-2xl px-4 py-4 mt-2 font-spaceGrotesk') }
                </form>
              </div>
            </div>
          )
      }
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

const defaultState = {
  firstname: '',
  lastname: '',
  phone: '',
  willRelocate: 'Yes',
  referral: '',
  resume: '',
  newResume: {},
  ethnicity: '',
  gender: '',
  locatedInUS: '',
  workAuthorized: '',
  disability: '',
  veteran: '',
  loading: true
}

function renderUseExistingResumeCheckbox(useExistingResume, setUseExistingResume) {
  function handleChange(e) {
    setUseExistingResume(e.target.checked);
  }
  return (
    <label 
      htmlFor='useExistingResume'
      className='mt-4 mb-5 flex items-center'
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

function renderButtonOrLoading(submissionObject, buttonString, buttonStyles) {
  console.log(submissionObject);
  if ( submissionObject.loading ) {
    return <LoadingSpinner />
  }
  if ( submissionObject.success ) {
    return <MdCheckCircle className='w-30 h-30 fill-emerald-500' />
  }
  return (
    <button 
      className={buttonStyles}
      type='submit'>
      {buttonString}
    </button>
  )
}