import { useState } from 'react';
import FormInput from '../../components/FormInput';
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
  const [fullName, setFullName] = useState('');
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

  const handleSubmit = (event) => {
    event.preventDefault();
    // Validation
    // TODO: Change errors to modal (or snackbar?)
    if (password !== verifyPassword) {
      alert('Passwords do not match');
      return;
    }
    if (skills.length < 3 ) {
      alert('Please select at least 3 skills');
      return;
    }

    console.log({fullName, email, expertise, yearsExperience, settingPref, linkedin_url, referredBy, resumeFile, password, verifyPassword});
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
            name='fullName'
            placeholder='Full name' 
            value={fullName}
            onChange={setFullName}
          />
          <FormInput
            type='text'
            name='email'
            placeholder='Email' 
            value={email}
            onChange={setEmail}
          />
          <FormInput
            type='single-select'
            name='expertise'
            placeholder='Expertise' 
            value={expertise}
            onChange={setExpertise}
            choices={expertiseChoices}
          />
          {/* Dropdown with typeahead?¿?¿?¿ */}
          <FormInput
            type='multi-select'
            name='roles'
            placeholder='What Roles Are You Interested In?' 
            value={roles}
            onChange={setRoles}
            choices={expertise ? roleChoices[expertise] : []}
          />
          {/* TODO: Dropdown with typeahead */}
          <FormInput
            type='multi-select'
            name='skills'
            placeholder='Please select at least 3 skills' 
            value={skills}
            onChange={setSkills}
            choices={skillChoices}
          />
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
          />
          <FormInput
            type='single-select'
            name='settingPref'
            placeholder='Work Setting Preference (Remote, Office)' 
            value={settingPref}
            onChange={setSettingPref}
            choices={['Any', 'Remote', 'Office']}
          />
          <FormInput
            type='text'
            name='linkedin_url'
            placeholder='LinkedIn URL' 
            value={linkedin_url}
            onChange={setLinkedin_url}
          />
          <FormInput
            type='single-select'
            name='referredBy'
            placeholder='How did you hear about us?' 
            value={referredBy}
            onChange={setReferredBy}
            choices={referralChoices}
          />
          {/* File input for resume */}
          <FormInput
            type='file'
            name='resumeFile'
            placeholder='Upload Resume'
            value={resumeFile}
            onChange={setResumeFile}
          />
          <FormInput
            type='password'
            name='password'
            placeholder='Password' 
            value={password}
            onChange={setPassword}
          />
          <FormInput
            type='password'
            name='verifyPassword'
            placeholder='Verify Password' 
            value={verifyPassword}
            onChange={setVerifyPassword}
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
