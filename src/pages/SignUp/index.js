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
// TODO: Errors array in state, check if input name is in errors when rendering input to highlight error (error={errors.includes(name)})
export default function SignUp() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [expertise, setExpertise] = useState('');
  const [roles, setRoles] = useState([]);
  const [skills, setSkills] = useState([]);
  const [yearsExperience, setYearsExperience] = useState('');
  const [settingPref, setSettingPref] = useState('');
  const [linkedin_url, setLinkedin_url] = useState('');
  const [referredBy, setReferredBy] = useState('');
  const [resumeFile, setResumeFile] = useState({});
  const [password, setPassword] = useState('');
  const [verifyPassword, setVerifyPassword] = useState('');
  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();
  const handleSubmit = (event) => {
    event.preventDefault();
    // Validation
    // TODO: Finish input validation
    // TODO: Change errors to modal (or snackbar?)
    const newErrors = [];
    if (password !== verifyPassword) {
      newErrors.push('password', 'verifyPassword');
    }
    if (skills.length < 3 ) {
      newErrors.push('skills');
    }

    if ( newErrors.length > 0 ) {
      setErrors(newErrors);
      return; 
    }
    const dataToSubmit = {firstName, lastName, email, expertise, yearsExperience, settingPref, linkedin_url, referredBy, resumeFile, password, verifyPassword};
    localStorage.setItem('userData', JSON.stringify(dataToSubmit));
    return navigate('/dashboard');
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
            value={firstName}
            onChange={setFirstName}
            error={errors.includes('firstName')}
          />
          <FormInput
            type='text'
            name='lastName'
            placeholder='Last name' 
            value={lastName}
            onChange={setLastName}
            error={errors.includes('lastName')}
          />
          <FormInput
            type='text'
            name='email'
            placeholder='Email' 
            value={email}
            onChange={setEmail}
            error={errors.includes('email')}
          />
          <FormInput
            type='single-select'
            name='expertise'
            placeholder='Expertise' 
            value={expertise}
            onChange={setExpertise}
            choices={expertiseChoices}
            error={errors.includes('expertise')}
          />
          {/* Dropdown with typeahead?¿?¿?¿ */}
          <FormInput
            type='multi-select'
            name='roles'
            placeholder='What Roles Are You Interested In?' 
            value={roles}
            onChange={setRoles}
            choices={expertise ? roleChoices[expertise] : []}
            error={errors.includes('roles')}
          />
          {/* TODO: Dropdown with typeahead */}
          <FormInput
            type='typeahead'
            name='skills'
            placeholder='Please select at least 3 skills' 
            value={skills}
            onChange={setSkills}
            choices={skillChoices}
            error={errors.includes('skills')}
          />
          <div>
            <p className='text-blue text-lg mt-4'>Chosen Skills</p>
            <hr className='border-solid border-blue border-1.5 mb-4' />
            <div className='flex flex-wrap mb-16'>
              {skills.length > 0 ? skills.map(skill => 
                <ChoiceTag
                  key={skill}
                  label={skill}
                  isActive={true}
                  handleClick={() => setSkills(skills.filter(s => s !== skill))}
                />
              ) : <p className='text-blue text-md'>No skills selected</p>}
            </div>
          </div>
          <FormInput
            type='single-select'
            name='yearsExperience'
            placeholder='Years of Experience' 
            value={yearsExperience}
            onChange={setYearsExperience}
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
            name='settingPref'
            placeholder='Work Setting Preference (Remote, Office)' 
            value={settingPref}
            onChange={setSettingPref}
            choices={['Any', 'Remote', 'Office']}
            error={errors.includes('settingPref')}
          />
          <FormInput
            type='text'
            name='linkedin_url'
            placeholder='LinkedIn URL' 
            value={linkedin_url}
            onChange={setLinkedin_url}
            error={errors.includes('linkedin_url')}
          />
          <FormInput
            type='single-select'
            name='referredBy'
            placeholder='How did you hear about us?' 
            value={referredBy}
            onChange={setReferredBy}
            choices={referralChoices}
            error={errors.includes('referredBy')}
          />
          {/* File input for resume */}
          <FormInput
            type='file'
            name='resumeFile'
            placeholder='Upload Resume'
            value={resumeFile}
            onChange={setResumeFile}
            error={errors.includes('resumeFile')}
          />
          <FormInput
            type='password'
            name='password'
            placeholder='Password' 
            value={password}
            onChange={setPassword}
            error={errors.includes('password')}
          />
          <FormInput
            type='password'
            name='verifyPassword'
            placeholder='Verify Password' 
            value={verifyPassword}
            onChange={setVerifyPassword}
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
