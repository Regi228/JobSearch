import { useState, useEffect } from 'react';
import { renderButtonOrLoading } from '../../../components/RegistrationForm/utils';

export default function AddCoordinator() {
  const [formObject, setFormObject] = useState( defaultState );
  const [submissionObject, setSubmissionObject] = useState({
    loading: false,
    success: false,
  });
  
  useEffect(() => {
    if ( submissionObject.loading ) {
      console.log('Call to add coordinator');
    }
  }, [submissionObject.loading]);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormObject({ ...formObject, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmissionObject({ ...submissionObject, loading: true });
  }

  const inputStyles = 'w-80 md:w-100 h-20 pl-4 mb-4 text-md md:text-lg font-bold font-spaceGrotesk border-lightGray border-solid border-2 rounded-2xl ';
  const buttonStyles = 'w-80 text-md md:text-lg bg-blue font-semibold text-white rounded-2xl px-4 py-4 mt-8 font-spaceGrotesk';
  const buttonString = 'Add Coordinator';
  return (
    <form 
      className='flex flex-col items-center w-full xl:max-w-400 px-15 xl:px-0 3xl:ml-10'
      onSubmit={handleSubmit}  
    >
      <input
        type='text'
        className={ inputStyles }
        name='firstname'
        placeholder='First Name'
        value={formObject.firstname}
        onChange={handleInputChange}
      />
      <input
        type='text'
        className={ inputStyles }
        name='lastname'
        placeholder='Last Name'
        value={formObject.lastname}
        onChange={handleInputChange}
      />
      <input
        type='text'
        className={ inputStyles }
        name='email'
        placeholder='Email'
        value={formObject.email}
        onChange={handleInputChange}
      />
      <input
        type='password'
        className={ inputStyles }
        name='password'
        placeholder='Password'
        value={formObject.password}
        onChange={handleInputChange}
      />
      <input
        type='password'
        className={ inputStyles }
        name='verifyPassword'
        placeholder='Verify Password'
        value={formObject.verifyPassword}
        onChange={handleInputChange}
      />
      { renderButtonOrLoading( submissionObject, buttonString, buttonStyles ) }
    </form>
  )
}

const defaultState = {
  firstname: '',
  lastname: '',
  email: '',
  password: '',
  verifyPassword: '',
  role: 'coordinator'
}