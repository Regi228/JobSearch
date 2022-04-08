import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import FormInput from '../FormInput';
import ChoiceTag from '../ChoiceTag';
import { 
  expertises as expertiseChoices, 
  roles as roleChoices,
  skills as skillChoices,
} from '../../utils/skillHierarchyMap';
import { MdCheckCircle } from 'react-icons/md';
import * as ROUTES from '../../routes';
import API from '../../services/API';
import LoadingSpinner from '../LoadingSpinner';

const defaultState = {
  firstName: '',
  lastName: '',
  email: '',
  expertise: '',
  roles: [],
  skills: [],
  experienceYears: '',
  workspace: '',
  linkedin: '',
  referredBy: '',
  resumeFile: {},
  password: '',
  verifyPassword: '',
};
export default function RegistrationForm() {
  const [formObj, setFormObj] = useState(defaultState);
  const [errors, setErrors] = useState([]);
  const [errorBlock, setErrorBlock] = useState('');
  const [submissionObject, setSubmissionObject] = useState({
    loading: false,
    success: false,
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(async () => { // Submit data
    // If loading object has been set to 'submitted', validate object and submit
    if ( submissionObject.loading ) {
      // Validation
      const newErrors = inputValidation(formObj);
      // Return and Re-render with errors if any are found
      if ( newErrors.length > 0 ) {
        setErrors(newErrors);
        setSubmissionObject({
          loading: false,
          success: false,
        });
        return; 
      }
      
      // Attempt to upload resume before submitting user data
      const resumeURL = await uploadResume(formObj.resumeFile);
      formObj.resume = resumeURL;
      delete formObj.resumeFile;
      
      // Format formObj
      const formattedFormObj = formatFormObj(formObj);

      // Submit to backend
      const response = await API.post('/register', formattedFormObj);
      if ( response.data.result === true ) {
        // Set success to true if on add-candidate page, navigate user to login if not
        if ( location.pathname === '/add-candidate' ) {
          return setSubmissionObject({
            loading: false,
            success: true,
          })
        } else {
          return navigate(ROUTES.login);
        }
      } else {
        console.log('Error: ', response.data.error);
        setErrorBlock(response.data.error);
        setSubmissionObject({
          loading: false,
          success: false,
        });
      }
    }
  }, [submissionObject.loading]);

  useEffect(async () => { // Clear state after a couple seconds
    if ( submissionObject.success ) {
      setTimeout(() => {
        setFormObj(defaultState);
        setSubmissionObject({
          loading: false,
          success: false,
        });
      }, 2000);
    }
  }, [submissionObject.success])

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorBlock('');
    setErrors([]);
    setSubmissionObject({ // Setting loading to true triggers register API call in useEffect
      loading: true,
      success: false,
    });
  }

  function handleChange(name, value) {
    setFormObj({
      ...formObj,
      [name]: value,
    });
  }

  // Alter header and pronoun based on who is registering the new user
  const addType = location.pathname === '/add-candidate' ? 'coordinator' : 'candidate';
  const headerString = addType === 'candidate' ? 'Let\'s create your account' : 'Add a new candidate';
  const pronoun = addType === 'candidate' ? 'you' : 'they';
  const buttonString = addType === 'candidate' ? 'Join' : 'Add Candidate';

  // Conditional styles
  const userRegisterStyles = 'flex flex-col items-center w-3/4 md:w-64% max-w-140 font-spaceGrotesk md:py-16 lg:py-24'
  const addCandidateStyles = 'flex flex-col items-center w-full font-spaceGrotesk'
  const containerStyles = addType === 'candidate' ? userRegisterStyles : addCandidateStyles;
  const midpointFlex = addType === 'candidate' ? '' : 'ml:flex justify-evenly';
  const flexWidth = addType === 'candidate' ? 'w-full' : 'ml:w-1/3';
  const buttonBaseStyles = 'h-20 bg-blue text-center text-white my-4 ';
  const buttonStyles = buttonBaseStyles + (addType === 'candidate' ? 'w-full ' : 'w-100 ');

  return (
    <form 
      className={containerStyles} 
      onSubmit={handleSubmit}>
      <h2 className='text-h4 md:text-h2 text-blue font-bold mb-16 text-center'>{ headerString }</h2>
      <div className={midpointFlex}>
        <div className={flexWidth}>
          <FormInput
            type='text'
            name='firstName'
            placeholder='First name' 
            value={formObj.firstName}
            onChange={handleChange}
            error={errors.includes('firstName')}
          />
          <FormInput
            type='text'
            name='lastName'
            placeholder='Last name' 
            value={formObj.lastName}
            onChange={handleChange}
            error={errors.includes('lastName')}
          />
          <FormInput
            type='text'
            name='email'
            placeholder='Email' 
            value={formObj.email}
            onChange={handleChange}
            error={errors.includes('email')}
          />
          <FormInput
            type='single-select'
            name='expertise'
            placeholder='Expertise' 
            value={formObj.expertise}
            onChange={handleChange}
            choices={expertiseChoices}
            error={errors.includes('expertise')}
          />
          <FormInput
            type='multi-select'
            name='roles'
            placeholder={`What roles are ${pronoun} interested in?`}
            value={formObj.roles}
            onChange={handleChange}
            choices={formObj.expertise ? roleChoices[formObj.expertise] : []}
            error={errors.includes('roles')}
          />
          <FormInput
            type='typeahead'
            dropdownType='tags'
            name='skills'
            placeholder='Please select at least 3 skills' 
            value={formObj.skills}
            onChange={handleChange}
            choices={skillChoices}
            error={errors.includes('skills')}
          />
          <div className='flex flex-wrap mt-4 mb-16 w-full'>
            {formObj.skills.length > 0 ? formObj.skills.map(skill => 
              <ChoiceTag
                key={skill}
                label={skill}
                isActive={true}
                handleClick={() => handleChange('skills', formObj.skills.filter(s => s !== skill))}
              />
            ) : <p className='text-blue text-md'>No skills selected</p>}
          </div>
        </div>
        <div className={flexWidth}>
          <FormInput
            type='single-select'
            name='experienceYears'
            placeholder='Years of Experience' 
            value={formObj.experienceYears}
            onChange={handleChange}
            choices={[
              '0-1',
              '2-4',
              '5-10',
              '11+'
            ]}
            error={errors.includes('experienceYears')}
          />
          <FormInput
            type='single-select'
            name='workspace'
            placeholder='Work Setting Preference (Remote, Office)' 
            value={formObj.workspace}
            onChange={handleChange}
            choices={['Any', 'Remote', 'Hybrid', 'On Site']}
            error={errors.includes('workspace')}
          />
          <FormInput
            type='text'
            name='linkedin'
            placeholder='LinkedIn URL' 
            value={formObj.linkedin}
            onChange={handleChange}
            error={errors.includes('linkedin')}
          />
          <FormInput
            type='single-select'
            name='referredBy'
            placeholder={`How did ${pronoun} hear about us?`} 
            value={formObj.referredBy}
            onChange={handleChange}
            choices={referralChoices}
            error={errors.includes('referredBy')}
          />
          {/* File input for resume */}
          <FormInput
            type='file'
            name='resumeFile'
            placeholder='Upload Resume'
            value={formObj.resumeFile}
            onChange={handleChange}
            error={errors.includes('resumeFile')}
          />
          <FormInput
            type='password'
            name='password'
            placeholder='Password' 
            value={formObj.password}
            onChange={handleChange}
            error={errors.includes('password')}
          />
          <FormInput
            type='password'
            name='verifyPassword'
            placeholder='Verify Password' 
            value={formObj.verifyPassword}
            onChange={handleChange}
            error={errors.includes('verifyPassword')}
          />
        </div>
      </div>
      { renderErrorBlock(errorBlock) }
      { renderButtonOrLoading(submissionObject, buttonString, buttonStyles) }
    </form>
  )
}

RegistrationForm.propTypes = {
  header: PropTypes.string,
}

function renderButtonOrLoading(submissionObject, buttonString, buttonStyles) {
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

function renderErrorBlock(errorBlock) {
  if (errorBlock) {
    return (
      <div className='flex flex-col items-center justify-center w-full'>
        <p className='text-rose-500 text-sm font-bold'>{errorBlock}</p>
      </div>
    )
  }
}

function inputValidation(formObj) {
  // TODO: Change errors to modal (or snackbar?)
  const newErrors = [];

  Object.entries(formObj).forEach(([key, value]) => {
    // If value is empty string or empty array, add to errors
    if (value === '' || (Array.isArray(value) && value.length === 0)) {
      newErrors.push(key);
    }
  });
  if ( !(formObj.resumeFile instanceof File) ) {
    newErrors.push('resumeFile');
  }
  if (formObj.password !== formObj.verifyPassword) {
    newErrors.push('password', 'verifyPassword');
  }
  if (formObj.skills.length < 3 ) {
    newErrors.push('skills');
  }
  return newErrors;
}

function formatFormObj(formObj) {
  const newFormObj = { ...formObj };
  delete newFormObj.verifyPassword;
  newFormObj.firstname = newFormObj.firstName;
  newFormObj.lastname = newFormObj.lastName;
  delete newFormObj.firstName;
  delete newFormObj.lastName;
  newFormObj.roles = newFormObj.roles.join(', ');
  newFormObj.skills = newFormObj.skills.join(', ');
  newFormObj.role = 'candidate';

  return newFormObj;
}

async function uploadResume(resumeFile) {
  const formData = new FormData();
  formData.append('file', resumeFile);
  const { data } = await API.post('/api/upload', formData);
  return data.file;
}

const referralChoices = [
  'LinkedIn',
  'Indeed',
  'Google',
  'Friend',
  'Other',
];