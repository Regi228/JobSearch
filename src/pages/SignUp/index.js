export default function SignUp() {
  const inputStyles = 'placeholder-blue font-bold w-full h-20 border-blue border-3 py-2 pl-2 sm:pl-4 mb-16 border-solid';
  return (
    <main className='sm:bg-tulsa-3-vert bg-cover bg-center flex justify-center pt-24 pb-76'>
      <div className='w-full sm:w-210 bg-white flex justify-center'>
        <form className='w-3/4 sm:w-64% font-spaceGrotesk'>
          <h2 className='w-full text-h4 sm:text-h2 text-blue font-bold my-16 text-center'>Let&apos;s create your account</h2>
          <input 
            type='text'
            name='fullName'
            className={inputStyles}
            placeholder='Full name' />
          <input 
            type='text'
            name='email'
            className={inputStyles}
            placeholder='Email' />
          <input 
            type='text'
            name='expertise'
            className={inputStyles}
            placeholder='Expertise' />
          <input 
            type='text'
            name='roles'
            className={inputStyles}
            placeholder='What Roles Are You Interested In?' />
          {/* Dropdown with typeahead */}
          <input 
            type='text'
            name='skills'
            className={inputStyles}
            placeholder='Please select at least 3 skills' />
          <input 
            type='text'
            name='yearsExperience'
            className={inputStyles}
            placeholder='Years of Experience' />
          <input 
            type='text'
            name='settingPref'
            className={inputStyles}
            placeholder='Work Setting Preference (Remote, Office)' />
          <input 
            type='text'
            name='linkedin_url'
            className={inputStyles}
            placeholder='LinkedIn URL' />
          <input 
            type='text'
            name='referredBy'
            className={inputStyles}
            placeholder='How did you hear about us?' />
          {/* File input for resume */}
          <input 
            type='text'
            name='resumeFile'
            className={inputStyles}
            placeholder='Upload Resume' />
          <input 
            type='text'
            name='password'
            className={inputStyles}
            placeholder='Full name' />
          <input 
            type='text'
            name='verifyPassword'
            className={inputStyles}
            placeholder='Verify Password' />
          <button className='w-full h-20 bg-blue text-center text-white mb-28'>Join</button>
        </form>
      </div>
    </main>
  )
}
