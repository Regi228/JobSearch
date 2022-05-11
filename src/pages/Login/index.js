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
      return ( <div className='text-errorRed mb-4'>{error}</div> )
    }
  }

  return (
    <section className='relative -mt-18 flex flex-col items-center mb-180'>
      <div
        className='w-full vw-640:bg-login-page-hero bg-cover bg-center h-240'
      />
      <div className='absolute w-full flex flex-col items-center'>
        {/* Shapes */}
        <div className='relative h-24 w-26 mt-34'>
          <div className='absolute top-0 right-0 h-9 w-9 bg-orangeHeroOverlay' />
          <div className='absolute bottom-0 left-0 h-14 w-14 bg-alertRed' />
        </div>
        {/* Header */}
        <div className='flex justify-center items-center h-40 bg-blue py-6 px-36 mt-16'>
          <h1 className='text-white text-[5.5rem] font-spaceGrotesk'>InTulsa Talent Network</h1>
        </div>
        <form 
          className='w-3/4 vw-640:w-250 font-spaceGrotesk rounded-3xl border border-gray border-solid bg-white mt-22 px-24' 
          onSubmit={(e) => handleSubmit(e)}
        >
          <h4 className='w-full text-h4 vw-640:text-h4 text-darkGray font-spaceGrotesk font-semibold mt-14 text-center'>Welcome back!</h4>
          <div className='flex justify-center items-center mb-12 mt-12'>
            <span className='text-ml text-darkGray mx-3'>Need an Account?</span>
            <Link
              to={ROUTES.signup}
              className='text-ml text-royalBlue underline mx-3'
            >
              Sign-up here
            </Link>
          </div>
          { renderError() }
          <FormInput 
            type='text'
            name='email'
            label='Login Email'
          />
          <FormInput 
            type='password'
            name='password'
            label='Password'
          />
          <div className='flex justify-between items-end mb-22'>
            <button 
              className='h-24 bg-royalBlue text-center text-white text-xl tracking-wide px-14 rounded-lg'
              type='submit'
            >
              Login
            </button>
            <Link 
              to={ROUTES.recovery} 
              className='text-royalBlue text-ml underline'>
              Forgot Password?
            </Link>
          </div>
        </form>
        <div className='text-ml leading-relaxed mt-8'>
          <span>Need Help? Just ask </span>
          <a
            href='mailto:help@intulsa.com'
            className='text-royalBlue underline'
          >
            help@intulsa.com
          </a>
        </div>
      </div>
    </section>
  )
}
