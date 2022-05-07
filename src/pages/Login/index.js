import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import FormInput from '../../components/FormInput';

import API from '../../services/API';
import AuthService from '../../services/auth';

export default function Login() {
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { email, password } = event.target;
    const res = await API.get(ROUTES.APIlogin, {
      params: {
        email: email.value,
        password: password.value,
      }
    });

    if ( res.data.result ) {
      AuthService.login(res.data.token);
    } else {
      setError(res.data.error);
    }
  };

  const renderError = () => {
    if ( error ) {
      return ( <div className='text-red-500 text-center mb-10'>{error}</div> )
    }
  }

  return (
    <main className='vw-640:bg-tulsa-3-vert bg-cover bg-center flex flex-col items-center vw-640:pt-24 vw-640:pb-76'>
      <div className='w-full vw-640:w-210 bg-white flex justify-center'>
        <form 
          className='w-3/4 vw-640:w-64% font-spaceGrotesk' 
          onSubmit={(e) => handleSubmit(e)}
        >
          <h2 className='w-full text-h4 vw-640:text-h2 text-royalBlue font-bold my-16 text-center'>Hello, again!</h2>
          <FormInput 
            type='text'
            name='email'
            placeholder='Email'
          />
          <FormInput 
            type='password'
            name='password'
            placeholder='Password'
          />
          <button 
            className='w-full h-20 bg-royalBlue text-center text-white mb-14'
            type='submit'
          >
            Login
          </button>
          { renderError() }
          <Link 
            to={ROUTES.recovery} 
            className='w-full text-royalBlue flex justify-center items-center mb-15'>
            Forgot Password?
          </Link>
        </form>
      </div>
      <div className='bg-lightGray w-3/4 vw-640:w-210 h-24 flex justify-center items-center'>
        <a
          href='mailto:help@intulsa.com'
          className='text-royalBlue font-bold text-sm text-center'
        >
          For help, please contact: help@intulsa.com
        </a>
      </div>
    </main>
  )
}
