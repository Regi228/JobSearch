import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../../components/FormInput';
import ChoiceTag from '../../components/ChoiceTag';
import { 
  expertises as expertiseChoices, 
  roles as roleChoices,
  skills as skillChoices,
} from '../../utils/skillHierarchyMap';

const referralChoices = [
  'LinkedIn',
  'Indeed',
  'Google',
  'Friend',
  'Other',
];

// TODO: Terms of Service?
export default function SignUp() {
  //! Change to big ol object
  const [formObj, setFormObj] = useState({
    firstName: '',
    lastName: '',
    email: '',
    expertise: '',
    roles: [],
    skills: [],
    yearsExperience: '',
    settingPreference: '',
    linkedin_url: '',
    referredBy: '',
    resumeFile: {},
    password: '',
    verifyPassword: '',
  });
  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    // Validation
    // TODO: Finish input validation
    // TODO: Change errors to modal (or snackbar?)
    // ! Separate validation into its own function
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

    // Return and Re-render with errors if any are found
    if ( newErrors.length > 0 ) {
      setErrors(newErrors);
      return; 
    }

    const dataToSubmit = {...formObj};
    localStorage.setItem('userData', JSON.stringify(dataToSubmit));
    return navigate('/dashboard');
  };

  const handleChange = (name, value) => {
    setFormObj({
      ...formObj,
      [name]: value,
    });
  };

  return (
    <main className='sm:bg-tulsa-3-vert bg-cover bg-center flex justify-center pt-24 pb-76'>
      <div className='w-full sm:w-210 bg-white flex justify-center'>
        <form 
          className='w-3/4 sm:w-64% font-spaceGrotesk' 
          onSubmit={handleSubmit}>
          <h2 className='w-full text-h4 sm:text-h2 text-blue font-bold my-16 text-center'>Let&apos;s create your account</h2>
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
          {/* Dropdown with typeahead?¿?¿?¿ */}
          <FormInput
            type='multi-select'
            name='roles'
            placeholder='What Roles Are You Interested In?' 
            value={formObj.roles}
            onChange={handleChange}
            choices={formObj.expertise ? roleChoices[formObj.expertise] : []}
            error={errors.includes('roles')}
          />
          {/* TODO: Dropdown with typeahead */}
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
          <div>
            <p className='text-blue text-lg mt-4'>Chosen Skills</p>
            <hr className='border-solid border-blue border-1.5 mb-4' />
            <div className='flex flex-wrap mb-16'>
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
          <FormInput
            type='single-select'
            name='yearsExperience'
            placeholder='Years of Experience' 
            value={formObj.yearsExperience}
            onChange={handleChange}
            choices={[
              '0-1',
              '2-4',
              '5-10',
              '11+'
            ]}
            error={errors.includes('yearsExperience')}
          />
          <FormInput
            type='single-select'
            name='settingPreference'
            placeholder='Work Setting Preference (Remote, Office)' 
            value={formObj.settingPreference}
            onChange={handleChange}
            choices={['Any', 'Remote', 'Office']}
            error={errors.includes('settingPreference')}
          />
          <FormInput
            type='text'
            name='linkedin_url'
            placeholder='LinkedIn URL' 
            value={formObj.linkedin_url}
            onChange={handleChange}
            error={errors.includes('linkedin_url')}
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
          <button 
            className='w-full h-20 bg-blue text-center text-white mb-28'
            type='submit'>
            Join
          </button>
        </form>
      </div>
    </main>
  )
}
