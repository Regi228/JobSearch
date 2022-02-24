import { useState } from 'react';

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [expertise, setExpertise] = useState('');
  // TODO: Remove
  // eslint-disable-next-line no-unused-vars
  const [roles, setRoles] = useState([]);
  // TODO: Remove
  // eslint-disable-next-line no-unused-vars
  const [skills, setSkills] = useState([]);
  const [yearsExperience, setYearsExperience] = useState('');
  const [settingPref, setSettingPref] = useState('');
  const [linkedin_url, setLinkedin_url] = useState('');
  const [referredBy, setReferredBy] = useState('');
  // State for file input??
  const [password, setPassword] = useState('');
  const [verifyPassword, setVerifyPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(fullName, email, expertise, yearsExperience, settingPref, linkedin_url, referredBy, password, verifyPassword);
  };

  const inputStyles = 'placeholder-blue font-bold w-full h-20 border-blue border-3 py-2 pl-2 sm:pl-6 mb-16 border-solid';

  return (
    <main className='sm:bg-tulsa-3-vert bg-cover bg-center flex justify-center pt-24 pb-76'>
      <div className='w-full sm:w-210 bg-white flex justify-center'>
        <form 
          className='w-3/4 sm:w-64% font-spaceGrotesk' 
          onSubmit={handleSubmit}>
          <h2 className='w-full text-h4 sm:text-h2 text-blue font-bold my-16 text-center'>Let&apos;s create your account</h2>
          <input 
            type='text'
            name='fullName'
            className={inputStyles}
            placeholder='Full name' 
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <input 
            type='text'
            name='email'
            className={inputStyles}
            placeholder='Email' 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type='text'
            name='expertise'
            className={inputStyles}
            placeholder='Expertise' 
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
          />
          {/* Dropdown with typeahead?¿?¿?¿ */}
          <input 
            type='text'
            name='roles'
            className={inputStyles}
            placeholder='What Roles Are You Interested In?' 
          />
          {/* Dropdown with typeahead */}
          <input 
            type='text'
            name='skills'
            className={inputStyles}
            placeholder='Please select at least 3 skills' 
          />
          <input 
            type='text'
            name='yearsExperience'
            className={inputStyles}
            placeholder='Years of Experience' 
            value={yearsExperience}
            onChange={(e) => setYearsExperience(e.target.value)}
          />
          <input 
            type='text'
            name='settingPref'
            className={inputStyles}
            placeholder='Work Setting Preference (Remote, Office)' 
            value={settingPref}
            onChange={(e) => setSettingPref(e.target.value)}
          />
          <input 
            type='text'
            name='linkedin_url'
            className={inputStyles}
            placeholder='LinkedIn URL' 
            value={linkedin_url}
            onChange={(e) => setLinkedin_url(e.target.value)}
          />
          <input 
            type='text'
            name='referredBy'
            className={inputStyles}
            placeholder='How did you hear about us?' 
            value={referredBy}
            onChange={(e) => setReferredBy(e.target.value)}
          />
          {/* File input for resume */}
          <input 
            type='text'
            name='resumeFile'
            className={inputStyles}
            placeholder='Upload Resume'
          />
          <input 
            type='text'
            name='password'
            className={inputStyles}
            placeholder='Password' 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input 
            type='text'
            name='verifyPassword'
            className={inputStyles}
            placeholder='Verify Password' 
            value={verifyPassword}
            onChange={(e) => setVerifyPassword(e.target.value)}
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
