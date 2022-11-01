import { useState, useEffect } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import Header from './Header';
import PhoneInput from 'react-phone-number-input/input'
import History from '../../components/History';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getCandidateById, updateCandidate } from '../../services/API';
import AuthService from '../../services/auth';
import { formatCandidateData } from '../../utils/formatFunctions';
import { PreferenceItem } from './PreferenceItem';
import { useCandidateContext } from '../../services/CandidateContext';
import Dropdown from '../../components/UniversalDropdown';
import FormInput from '../../components/FormInput';
import { FiEdit } from 'react-icons/fi';
import * as ROUTES from '../../routes';
import API from '../../services/API';
import {
  ethnicityChoices,
  Checkbox,
  genderChoices,
  veteranStatusChoices
} from '../Apply/utils';
import { referralChoices, communityChoices } from '../../utils/dbFieldMapping';
import PropTypes from 'prop-types';


const PREFERENCE_ITEMS = {
  activelyLooking: 'I’m actively looking for a job',
  openToGetIntro: 'I\'m open to getting introductions from companies',
  willRelocate: 'I’m willing to relocate to Tulsa OK',
  willReceiveNotification: 'Receive emails about relevant opportunities based on your profile'
}

// Mock date generator
const dateArr = [];
for (let i = 0; i < 6; i++) {
  const date = new Date();
  if (i === 1) { date.setHours(date.getHours() - 2); }
  else if (i === 2) { date.setDate(date.getDate() - 1); }
  else { date.setMonth(date.getMonth() - i); }
  dateArr.push(date);
}

const mockExtendedCandidateData = {
  history: [
    {
      id: '1b5f24c6-4a99-409b-8f05-06353e5d9ce6',
      createdAt: dateArr[0].toISOString(),
      message: 'Applied for GitWit\'s {careerName} position',
      careerId: 'a5395eb9-31c2-48ec-93ea-75d5230defc2',
      careerName: 'Software Engineer'
    },
    {
      id: '16425702-cee1-4d4f-b683-65db137d11a0',
      createdAt: dateArr[1].toISOString(),
      message: 'Viewed GitWit\'s {careerName} listing',
      careerId: '2d641494-2102-4477-b8f2-af67ae6e37f1',
      careerName: 'Software Engineer'
    },
    {
      id: '0c47ee1e-6695-49f1-87fe-94ff4e9a0cdc',
      createdAt: dateArr[2].toISOString(),
      message: 'Megan Thomas pushed GitWit\'s {careerName} listing to Zach Alvstad',
      careerId: 'd2656b55-7bd6-46d6-aee2-8f0f3005a965',
      careerName: 'Software Engineer'
    },
    {
      id: 'c0ab9a56-f28d-4cbe-bb6e-40a051a410b1',
      createdAt: dateArr[3].toISOString(),
      message: 'Updated address to: 301 E Archer St, Tulsa, OK 74120'
    },
    {
      id: 'bbf80761-4e4e-4c6e-9c4d-d2a9c84df436',
      createdAt: dateArr[4].toISOString(),
      message: 'Added phone #: 918-234-5678'
    },
    {
      id: 'c1b17bfe-b24e-4db2-9092-4c41645a3048',
      createdAt: dateArr[5].toISOString(),
      message: 'Created Profile'
    },
  ]
};

export default function Candidate() {
  // Redirect if userRole is 'candidate' unless it's their profile, candidates should not be able to see other candidates
  const { role } = AuthService.getProfile();
  const { setCurrentUser } = useCandidateContext()
  const path = useLocation().pathname;
  const isProfilePage = path === '/profile';
  if (role === 'candidate' && !isProfilePage) {
    return <Navigate to='/' />
  }

  const id = !isProfilePage ? path.split('/')[2] : AuthService.getProfile().user_id;
  const [candidateData, setCandidateData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    const candidate = await getCandidateById(id);
    const formattedCandidate = formatCandidateData({ id, ...candidate, ...mockExtendedCandidateData });
    setCandidateData(formattedCandidate);
    setLoading(false);
  }, []);

  async function handleCandidateUpdate(updateObject) {
    const formattedUpdateObject = {};
    Object.keys(updateObject).forEach(key => {
      if (updateObject[key] === '') {
        updateObject[key] = null;
      }
      if (updateObject[key] !== candidateData[key]) {
        formattedUpdateObject[key] = updateObject[key];
      }
    });
    const formatUserObjectForRender = formatCandidateData({ ...candidateData, ...updateObject });
    setCandidateData(formatUserObjectForRender);
    const response = await updateCandidate(formattedUpdateObject, candidateData.id);
    if (isProfilePage) {
      setCurrentUser({...response.data})
    }
    if (response.result === false) {
      console.log('Error updating candidate: ', response.error);
    }
  }

  const hrStyles = 'mb-12 ';
  const baseHeaderStyles = 'text-h4 font-bold text-black70% ';
  const headerStyles = baseHeaderStyles + 'mb-12';

  if (loading) { return <LoadingSpinner /> }
  return (
    <div className='flex flex-col space-y-16'>
      {isProfilePage &&
        <div className='border rounded-xl bg-white p-12'>
          <h3 className='text-h5 font-medium mb-15 text-black70% font-spaceGrotesk'>My Preferences</h3>
          <PreferenceItem
            toggled={candidateData.activelyLooking}
            fieldName='activelyLooking'
            label={PREFERENCE_ITEMS.activelyLooking}
            onUpdate={handleCandidateUpdate} />
          <PreferenceItem
            toggled={candidateData.willRelocate}
            fieldName='willRelocate'
            label={PREFERENCE_ITEMS.willRelocate}
            onUpdate={handleCandidateUpdate} />
          <PreferenceItem
            toggled={candidateData.willReceiveNotification}
            fieldName='willReceiveNotification'
            label={PREFERENCE_ITEMS.willReceiveNotification}
            onUpdate={handleCandidateUpdate} />
        </div>
      }
      <div className='border rounded-xl bg-white p-15'>
        <Header
          candidateData={candidateData}
          handleCandidateUpdate={handleCandidateUpdate} />
        <hr className={hrStyles} />
        <History
          historyArr={candidateData.history}
          id={id}
          headerStyles={headerStyles}
          hrStyles={hrStyles}
        />
      </div>

      <PersonalInfo
        candidateData={candidateData}
        handleCandidateUpdate={handleCandidateUpdate} />

      <div className='flex flex-col space-y-8 mb-9 border rounded-xl bg-white p-12'>
        <h3 className='text-xl'>Password</h3>
        <PasswordResetButton candidateData={candidateData} />
      </div>
    </div>
  )
}

const PasswordResetButton = ({candidateData}) => {
  const [response, setResponse] = useState('');
  const [condition, setCondition] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { email } = candidateData;
    const res = await API.post(ROUTES.APIaccountRecovery, {
      email: email
    });

    if ( res.data.result ) {
      setType('Please check your email for instructions', true);
    } else {
      setType(res.data.error, false);
    }
  };
  function setType(response, condition) {
    setCondition(condition);
    setResponse(response);
  }

  function renderResponse () {
    const successStyle = 'mb-4 text-success';
    const errorStyle = 'mb-4 text-error';
    if( response ) {
      return ( <div className={condition ? successStyle : errorStyle}>{response}</div> )
    }
  }
  return (
    <div className='flex flex-col space-y-8'>
      <button
        className='h-20 w-150 bg-royalBlue text-center text-white text-md px-12 rounded-lg'
        onClick={handleSubmit}
      >
          Request Password Reset
      </button>
      
      {renderResponse()}
    </div>
  )
}

PasswordResetButton.propTypes = {
  candidateData: PropTypes.object.isRequired
};

const PersonalInfo = ({candidateData, handleCandidateUpdate}) => {
  const [formData, setFormData] = useState({
    firstname: candidateData.firstname,
    lastname: candidateData.lastname,
    email: candidateData.email,
    phone: candidateData.phone,
    willRelocate: candidateData.willRelocate,
    authorizedInUs: candidateData.authorizedInUs,
    pronouns: candidateData.pronouns,
    zip: candidateData.zip,
    city: candidateData.city,
    address: candidateData.address1,
    country: candidateData.country,
  })

  const [editMode, setEditMode] = useState(false);

  console.log({ candidateData})

  const [referralChoice, setReferralChoice] = useState(false);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleChange(name, value) {
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleReferralChoice(name, value) {
    if( value === 'Community Partner') {
      setReferralChoice(true);
    }
    if( value !== 'Community Partner' ) {
      setReferralChoice(false);
      setFormData({
        ...formData,
        community: ''
      });
    }
    handleChange(name, value);
  }

  function handleCommunityChoice(name, value) {
    setFormData({
      ...formData,
      referredBy: value
    })
    setReferralChoice(false);
  }

  function handlePhoneInputChange(value) {
    setFormData({ ...formData, phone: value });
  }

  const disabled = !editMode;
  
  const labelStyles = 'w-full';
  const labelTextStyles = 'text-xs vw-768:text-base text-charcoal leading-8 mt-8 ';
  const inputStyles = 'disabled:disabled disabled:cursor-not-allowed block w-full bg-lightGrey leading-8 text-sm vw-768:text-base border border-solid border-charcoal rounded-xl px-4 py-s mt-2 cursor-pointer disabled:bg-midGrey disabled:cursor-not-allowed ';

  async function submitData() {
    handleCandidateUpdate(formData);
  }

  function onSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className='mb-9 border rounded-xl bg-white p-12'>
      <form onSubmit={onSubmit}>
        <div className='flex justify-between items-center'>
          <h3 className='text-h5 font-medium mb-15 text-black70% font-spaceGrotesk'>Personal Info</h3>
          { !editMode && renderEditIcon(candidateData, setEditMode)}
        </div>
        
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
                  value={formData.firstname}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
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
                  value={formData.lastname}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
                />
              </label>
            </div>
            <div className='vw-1280:flex gap-12'>
              <label
                htmlFor='email'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Email</p>
                <input
                  type='text'
                  name='email'
                  id='email'
                  placeholder='Email'
                  value={formData.email}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
                />
              </label>
              <label
                htmlFor='phone'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Phone</p>
                <PhoneInput
                  name='phone'
                  international
                  withCountryCallingCode
                  className={inputStyles}
                  value={formData.phone}
                  onChange={handlePhoneInputChange}
                  disabled={disabled}
                  required/>
              </label>
            </div>
            <div className='vw-1280:flex gap-12'>
              <label
                htmlFor='address'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Address</p>
                <input
                  type='text'
                  name='address'
                  id='address'
                  placeholder='Address'
                  value={formData.address}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
                />
              </label>
              <label
                htmlFor='country'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Country</p>
                <input
                  type='text'
                  name='country'
                  id='country'
                  placeholder='Country'
                  value={formData.country}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
                />
              </label>
            </div>
            <div className='vw-1280:flex gap-12'>
              <label
                htmlFor='zip'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Zip/Postal Code</p>
                <input
                  type='text'
                  name='zip'
                  id='zip'
                  placeholder='Zip/Postal Code'
                  value={formData.zip}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
                />
              </label>
              <label
                htmlFor='city'
                className={labelStyles}
              >
                <p className={labelTextStyles}>City</p>
                <input
                  type='text'
                  name='city'
                  id='city'
                  placeholder='City'
                  value={formData.city}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                  disabled={disabled}
                />
              </label>
            </div>
          </div>
          <div className="flex flex-col pt-16">
            <span>Are you legally authorized to work in the US on a fulltime basis for any employer?</span>
            <div className='flex space-x-16'>
              <Checkbox 
                name='authorizedInUs'
                disabled={disabled}
                attribute='Yes'
                setOptionValue={ () => setFormData({...formData, authorizedInUs: 'Yes' }) }
                optionValue={ formData.authorizedInUs }
              />
              <Checkbox 
                name='authorizedInUs'
                disabled={disabled}
                attribute='No'
                setOptionValue={ () => setFormData({...formData, authorizedInUs: 'No' }) }
                optionValue={ formData.authorizedInUs }
              />
              <Checkbox 
                name='authorizedInUs'
                disabled={disabled}
                attribute='In process'
                setOptionValue={ () => setFormData({...formData, authorizedInUs: 'In process' }) }
                optionValue={ formData.authorizedInUs }
              />
            </div>
          </div>
          <FormInput
            type='single-select'
            name='referredBy'
            label={`How did you hear about the Talent inTulsa network?`}
            value={formData.referredBy}
            onChange={handleReferralChoice}
            required={true}
            choices={referralChoices}
            disabled={disabled}
          />
          { renderCommunity(referralChoice, formData, handleCommunityChoice, communityChoices) }
          <div className='vw-1280:flex flex-col'>
            <h3 className='text-xl'>Equal Opportunity Employer Voluntary Self-Identification Form</h3>
            <div className='vw-1280:flex gap-12'>
              <label
                htmlFor='gender'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Voluntary Self-ID of Gender</p>
                <Dropdown
                  name='gender'
                  choices={ genderChoices }
                  currentChosen={ formData.gender }
                  handleChange={ handleInputChange }
                  inputStyles={ inputStyles }
                  disabled={ disabled }
                />
              </label>
            </div>
            <div className='vw-1280:flex gap-12'>
              <label
                htmlFor='ethnicity'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Voluntary Self-ID of Ethnicity and Race</p>
                <Dropdown
                  name='ethnicity'
                  choices={ ethnicityChoices }
                  currentChosen={ formData.ethnicity }
                  handleChange={ handleInputChange }
                  inputStyles={ inputStyles }
                  disabled={ disabled }
                />
              </label>
            </div>

            <div className='vw-1280:flex gap-12'>
              <label
                htmlFor='ethnicity'
                className={labelStyles}
              >
                <p className={labelTextStyles}>Voluntary Self-ID of Veteran Status</p>
                <Dropdown
                  name='veteran'
                  choices={ veteranStatusChoices }
                  currentChosen={ formData.veteran }
                  handleChange={ handleInputChange }
                  inputStyles={ inputStyles }
                  disabled={ disabled }
                />
              </label>
            </div>
          </div>
        </div>
        {editMode && <div className='w-full flex justify-between mt-16'>
          <button 
            onClick={() => setEditMode(false)} 
            className='bg-white text-blue-500 border-blue-500 border-1.5 text-lg  rounded-md px-4 py-2'>Cancel</button>
          <button 
            className='bg-blue-500 text-white text-lg rounded-md px-4 py-2 flex justify-center items-center'
            onClick={submitData}
          >
            <span>Save</span>
          </button>
        </div>}
      </form>
    </div>
  )


}

function renderCommunity (referralChoice, commObj, handleCommunityChoice, communityChoices) {

  if( referralChoice ) {
    return (<>
      <FormInput
        type='single-select'
        name='community'
        label='Which Community Partner?'
        value={commObj.community}
        onChange={handleCommunityChoice}
        choices={communityChoices}
      />
    </>)
  }
  return
}

PersonalInfo.propTypes = {
  candidateData: PropTypes.object.isRequired,
  handleCandidateUpdate: PropTypes.func.isRequired,
}

function renderEditIcon(candidateData, setEditMode) {
  const handleClick = () => {
    setEditMode(true);
  }
  const isProfileOwner = candidateData.id === AuthService.getProfile().user_id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return (
    <button  
      className='flex space-x-2 text-xl leading-none py-4 justify-center items-center text-royalBlue border-1.5 rounded-lg px-4 pr-6 border-solid border-royalBlue'
      onClick={handleClick}>
      <FiEdit className='h-[3rem] w-[3rem] ml-4 stroke-royalBlue cursor-pointer' />
      <span>Edit</span>
    </button>
  )
}
