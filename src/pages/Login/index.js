import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import FormInput from '../../components/FormInput';

import API from '../../services/axios';
import AuthService from '../../services/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const res = await API.get(ROUTES.APIlogin, {
      params: {
        email,
        password,
      }
    });

    if ( res.data.result ) {
      AuthService.login(res.data.token);
    } else {
      setError(res.data.error);
    }
  };

  const handleChange = (name, value) => {
    if ( name === 'email' ) {
      setEmail(value);
    } else {
      setPassword(value);
    }
  };

  const renderError = () => {
    if ( error ) {
      return ( <div className='text-red-500 text-center mb-10'>{error}</div> )
    }
  }

  return (
    <main className='sm:bg-tulsa-3-vert bg-cover bg-center flex flex-col items-center pt-24 pb-76'>
      <div className='w-full sm:w-210 bg-white flex justify-center'>
        <form 
          className='w-3/4 sm:w-64% font-spaceGrotesk' 
          onSubmit={(e) => handleSubmit(e)}
        >
          <h2 className='w-full text-h4 sm:text-h2 text-blue font-bold my-16 text-center'>Hello, again!</h2>
          <FormInput 
            type='text'
            name='email'
            placeholder='Email'
            value={email}
            onChange={handleChange}
          />
          <FormInput 
            type='password'
            name='password'
            placeholder='Password'
            value={password}
            onChange={handleChange}
          />
          <button 
            className='w-full h-20 bg-blue text-center text-white mb-14'
            type='submit'
          >
            Login
          </button>
          { renderError() }
          <Link 
            to={ROUTES.recovery} 
            className='w-full text-blue flex justify-center items-center mb-15'>
            Forgot Password?
          </Link>
        </form>
      </div>
      <div className='bg-lightGray w-3/4 sm:w-210 h-24 flex justify-center items-center'>
        <a
          href='mailto:help@intulsa.com'
          className='text-blue font-bold text-sm'
        >
          For help, please contact: help@intulsa.com
        </a>
      </div>
    </main>
  )
}
