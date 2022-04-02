import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../../components/FormInput';
import ChoiceTag from '../../components/ChoiceTag';
import { 
  expertises as expertiseChoices, 
  roles as roleChoices,
  skills as skillChoices,
} from '../../utils/skillHierarchyMap';
import * as ROUTES from '../../routes';
import API from '../../services/axios';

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

// TODO: Terms of Service?
export default function SignUp() {
  const [formObj, setFormObj] = useState({
    firstName: '',
    lastName: '',
    email: '',
    expertise: '',
    roles: [],
    skills: [],
    yearsOfExperience: '',
    seniority: '',
    settingPreference: '',
    linkedin: '',
    referredBy: '',
    resumeFile: {},
    password: '',
    verifyPassword: '',
  });
  const [errors, setErrors] = useState([]);
  const [errorBlock, setErrorBlock] = useState('');

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    // Validation
    const newErrors = inputValidation(formObj);
    // Return and Re-render with errors if any are found
    if ( newErrors.length > 0 ) {
      setErrors(newErrors);
      return; 
    }

    // Attempt to upload resume before submitting user data
    const resumeURL = await uploadResume(formObj.resumeFile);
    formObj.resume = resumeURL;
    delete formObj.resumeFile;
    
    // Format formObj
    const formattedFormObj = formatFormObj(formObj);

    // Submit to backend
    const response = await API.post('/register', formattedFormObj); // TODO: API: Replace with POST request
    if ( response.data.result === true ) {
      return navigate(ROUTES.login);
    } else {
      console.log('Error: ', response.data.error);
      setErrorBlock(response.data.error);
    }
  }

  function handleChange(name, value) {
    setFormObj({
      ...formObj,
      [name]: value,
    });
  }

  return (
    <main className='md:bg-tulsa-3-vert bg-cover bg-center flex justify-center pt-24 pb-76'>
      <div className='w-full md:w-2/3 max-w-300 bg-white flex justify-center'>
        <form 
          className='flex flex-col items-center w-3/4 md:w-64% max-w-140 font-spaceGrotesk py-16 lg:py-24' 
          onSubmit={handleSubmit}>
          <h2 className='text-h4 md:text-h2 text-blue font-bold mb-16 text-center'>Let&apos;s create your account</h2>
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
            placeholder='What Roles Are You Interested In?' 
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
          <FormInput
            type='single-select'
            name='yearsOfExperience'
            placeholder='Years of Experience' 
            value={formObj.yearsOfExperience}
            onChange={handleChange}
            choices={[
              '0-1',
              '2-4',
              '5-10',
              '11+'
            ]}
            error={errors.includes('yearsOfExperience')}
          />
          <FormInput
            type='single-select'
            name='seniority'
            placeholder='Seniority Level' 
            value={formObj.seniority}
            onChange={handleChange}
            choices={[
              'Entry',
              'Mid',
              'Senior',
              'Executive'
            ]}
            error={errors.includes('seniority')}
          />
          <FormInput
            type='single-select'
            name='settingPreference'
            placeholder='Work Setting Preference (Remote, Office)' 
            value={formObj.settingPreference}
            onChange={handleChange}
            choices={['Any', 'Remote', 'Hybrid', 'On Site']}
            error={errors.includes('settingPreference')}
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
            placeholder='How did you hear about us?' 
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
          { renderErrorBlock(errorBlock) }
          <button 
            className='w-full h-20 bg-blue text-center text-white my-4'
            type='submit'>
            Join
          </button>
        </form>
      </div>
    </main>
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