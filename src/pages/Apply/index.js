import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
// import PhoneInput from 'react-phone-number-input/input'
import Dropdown from '../../components/UniversalDropdown';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { getCandidateById, getJobById, applyToJob } from '../../services/API';
import AuthService from '../../services/auth';
import { ethnicityMap, genderMap, veteranStatusMap, disabilityMap } from '../../utils/dbFieldMapping';
import {
  ethnicityChoices,
  genderChoices,
  veteranStatusChoices,
  disabilityChoices,
  jobReferralChoices,
  defaultState,
  defaultCareerState,
  renderUseExistingResumeCheckbox,
  renderButtonOrLoading,
  formatApplicationObject,
  updateCandidateIfNeeded
} from './utils';
import LoadingSpinner from '../../components/LoadingSpinner';

const renderError = (error) => {
  if ( error ) {
    return ( <div className='text-error mb-4'>{error}</div> )
  } else {
    return null;
  }
}

export default function Apply() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const isLoggedIn = AuthService.loggedIn();
  // State
  const [career, setCareer] = useState(defaultCareerState);
  const [originalObject, setOriginalObject] = useState({});
  const [applicationObject, setApplicationObject] = useState(defaultState);
  const [useExistingResume, setUseExistingResume] = useState(false);
  const [submissionObject, setSubmissionObject] = useState({
    loading: false,
    success: false,
    error: false,
    errorMessage: ''
  });

  useEffect(async () => {
    if ( !isLoggedIn ) {
      const careerData = await getJobById(jobId);
      setCareer(careerData);
      setOriginalObject(defaultState);
      setApplicationObject({ ...defaultState, loading: false });
      return;
    }
    try {
      const { user_id } = AuthService.getProfile();
      const [careerData, candidateData] = await Promise.all([
        getJobById(jobId),
        getCandidateById(user_id),
      ]);
      if ( candidateData.willRelocate === true ) {
        candidateData.willRelocate = 'Yes';
      } else {
        candidateData.willRelocate = 'No';
      }
      if ( candidateData.workAuthorized === true ) {
        candidateData.workAuthorized = 'Yes';
      } else {
        candidateData.workAuthorized = 'No';
      }
      // Turn API IDs into appropriate values
      candidateData.ethnicity = ethnicityMap[candidateData.ethnicity || 'U']; // 'U' is default ("Prefer not to say")
      candidateData.gender = genderMap[candidateData.gender || 'U']; // 'U' is default ("Prefer not to say")
      candidateData.disability = disabilityMap[candidateData.disability || 'U']; // 'U' is default ("Prefer not to say")
      candidateData.veteran = veteranStatusMap[candidateData.veteran || 'U']; // 'U' is default ("Prefer not to say")
      // If resume exists, select "Use Existing Resume" checkbox by default
      if ( candidateData.resume ) {
        setUseExistingResume(true);
      }
      // Adding default as profile doesn't have ethnicity to default to
      if( candidateData.ethnicity === undefined ) {
        candidateData.ethnicity = 'Prefer not to say';
      }
      const stateObject = {
        ...applicationObject,
        ...candidateData,
      };

      setCareer({ ...careerData, loading: false });
      setOriginalObject(stateObject);
      setApplicationObject({ ...stateObject, loading: false });
    } catch(e) {
      console.log('error', e);
    }
  }, []);
  useEffect(async () => {
    if ( submissionObject.loading ) {
      const response = await submitData();
      if ( response.result === true ) {
        setSubmissionObject({
          loading: false,
          success: true,
        });
      } else {
        setSubmissionObject({
          loading: false,
          error: true,
          errorMessage: response.message
        });
      }
    }
  }, [submissionObject.loading]);

  function handleSubmit(e) {
    e.preventDefault();
    console.log(submissionObject);
    setSubmissionObject({ loading: true });
  }

  async function submitData() {
    // Format object for API
    const formattedObject = await formatApplicationObject(applicationObject, useExistingResume);
    if ( isLoggedIn ) {
      // Check if any values have changed, update user with new values if so
      updateCandidateIfNeeded(formattedObject, originalObject);
    }

    const response = await applyToJob(jobId, formattedObject.id);
    return response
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

  const labelStyles = 'w-full';
  const labelTextStyles = 'text-xs vw-768:text-base text-charcoal leading-8 mt-8 ';
  const inputStyles = 'block w-full bg-lightGrey leading-8 text-sm vw-768:text-base border border-solid border-charcoal rounded-xl px-4 py-s mt-2 cursor-pointer disabled:bg-midGrey disabled:cursor-not-allowed ';

  if ( career.loading || applicationObject.loading ) {
    return <LoadingSpinner viewportCentered />
  }


  return (<>
    <PageHeader
      headerText='Application Form'
      IconComponent={HiOutlineClipboardCheck}
      classOverride='h-20 w-20 stroke-royalBlue'
      colorizeStroke
      backButton
    />
    <form
      onSubmit={handleSubmit}
      className='w-80% mx-auto bg-white border-lightGrey border-2 border-solid rounded-xl pt-24 pb-24 px-l vw-1280:w-90% vw-1280:mx-0 vw-1280:px-xxl-3 vw-1280:pt-xxl vw-1280:pb-xxl-4'
    >
      {/* Form Header */}
      <div className='flex items-center mb-4 vw-1280:mb-xxl-4'>
        {/* Company Logo */}
        <div className='w-34 h-34 mr-6 vw-768:w-40 vw-768:h-40 vw-1280:w-48 vw-1280:h-48 vw-1280:mr-xl'>
          {career.company.logo ?
            <img
              src={career.company.logo}
              alt={`${career.company.name} logo`}
              className='object-contain w-full h-full'
            />
            :
            <CareerIcon className='object-contain w-full h-full fill-royalBlue' />
          }
        </div>
        {/* Apply to {companyName} for {careerTitle} */}
        <div>
          <p className='text-ml font-semibold font-spaceGrotesk text-charcoal vw-768:text-lg vw-1280:text-royalBlue vw-1280:uppercase vw-1280:text-md'>Apply to</p>
          <p className='text-md font-semibold font-spaceGrotesk text-charcoal vw-768:text-ml vw-1280:text-xl vw-1280:mt-2'>{career.company.name}</p>
          <p className='text-sm vw-768:text-base text-charcoal vw-1280:mt-2'>{career.title}</p>
        </div>
      </div>
      <hr className='mb-18' />
      {/* Form Inputs */}
      <div className='w-full px-l'>
        <div className='vw-1280:flex flex-col'>
          <div className='vw-1280:flex gap-12'>
            <label
              htmlFor='firstname'
              className={labelStyles}
            >
              <p className={labelTextStyles}>First Name</p>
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
            <label
              htmlFor='lastname'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Last Name</p>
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
          </div>
          <div className='vw-1280:flex gap-12'>
            <label
              htmlFor='phone'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Phone</p>
              <input
                type='phone'
                name='phone'
                id='phone'
                value={applicationObject.phone}
                onChange={handlePhoneInputChange}
                className={inputStyles}
                required
              />
            </label>
            <label
              htmlFor='willRelocate'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Willing to Relocate?</p>
              <Dropdown
                name='willRelocate'
                choices={['Yes', 'No']}
                currentChosen={applicationObject.willRelocate}
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
            </label>
          </div>
          <div className='vw-1280:flex gap-12'>
            <label
              htmlFor='referral'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Referred By</p>
              <Dropdown
                name='referral'
                choices={jobReferralChoices}
                currentChosen={applicationObject.referral}
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
            </label>
            <label
              htmlFor='newResume'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Resume</p>
              <input
                type='file'
                name='newResume'
                placeholder='Resume'
                className={inputStyles}
                onChange={ handleFileInputChange }
                disabled={ useExistingResume }
              />
              { originalObject.resume && renderUseExistingResumeCheckbox( useExistingResume, setUseExistingResume) }
            </label>
          </div>
        </div>
        <div className='flex flex-wrap items-center mt-16 mb-1'>
          <span className='text-lg vw-1280:text-h6 text-royalBlue font-semibold mr-2'>Voluntary</span>
          <span className='text-lg vw-1280:text-h6 text-royalBlue font-semibold'>Self-Identification</span>
        </div>
        <div className='vw-1280:flex flex-col'>
          <div className='vw-1280:flex gap-12'>
            <label
              htmlFor='ethnicity'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Race / Ethnicity</p>
              <Dropdown
                name='ethnicity'
                choices={ ethnicityChoices }
                currentChosen={ applicationObject.ethnicity }
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
              {/* Bugged */}
            </label>
            <label
              htmlFor='gender'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Gender</p>
              <Dropdown
                name='gender'
                choices={ genderChoices }
                currentChosen={ applicationObject.gender }
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
            </label>
          </div>
          <div className='vw-1280:flex gap-12'>
            <label
              htmlFor='workAuthorized'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Authorized to work in U.S.</p>
              <Dropdown
                name='workAuthorized'
                choices={ [ 'Yes', 'No' ] }
                currentChosen={ applicationObject.workAuthorized }
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
            </label>
            <label
              htmlFor='veteran'
              className={labelStyles}
            >
              <p className={labelTextStyles}>U.S. Veteran</p>
              <Dropdown
                name='veteran'
                choices={ veteranStatusChoices }
                currentChosen={ applicationObject.veteran }
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
            </label>
          </div>
          <div className='vw-1280:flex gap-12'>
            <label
              htmlFor='disability'
              className={labelStyles}
            >
              <p className={labelTextStyles}>Disabilities</p>
              <Dropdown
                name='disability'
                choices={ disabilityChoices }
                currentChosen={ applicationObject.disability }
                handleChange={ handleInputChange }
                inputStyles={ inputStyles }
              />
            </label>
          </div>
        </div>
        <div className='mt-20 flex flex-col vw-1280:flex-row items-center gap-8'>
          { renderButtonOrLoading(submissionObject, 'Submit Application', 'w-full vw-1280:w-90 text-lg bg-royalBlue text-white rounded-xl px-4 py-xs') }
          <button
            className='px-xl py-xs border-2 border-royalBlue text-royalBlue rounded-xl text-md'
            onClick={ () => navigate(-1) }
          >
          Back
          </button>
          { renderError( submissionObject.errorMessage ) }
        </div>
      </div>
    </form>
  </>)
}
