import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: Send data to API
    console.log(email, password);
  };

  const inputStyles = 'placeholder-blue font-bold w-full h-20 border-blue border-3 py-2 pl-2 sm:pl-4 mb-16 border-solid';
  return (
    <main className='sm:bg-tulsa-3-vert bg-cover bg-center flex flex-col items-center pt-24 pb-76'>
      <div className='w-full sm:w-210 bg-white flex justify-center'>
        <form 
          className='w-3/4 sm:w-64% font-spaceGrotesk' 
          onSubmit={(e) => handleSubmit(e)}
        >
          <h2 className='w-full text-h4 sm:text-h2 text-blue font-bold my-16 text-center'>Hello, again!</h2>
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
            name='password'
            className={inputStyles}
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button 
            className='w-full h-20 bg-blue text-center text-white mb-14'
            type='submit'
          >
            Join
          </button>
          <Link 
            to={ROUTES.recovery} 
            className='w-full text-blue flex justify-center items-center mb-15'>
            Forgot Password?
          </Link>
        </form>
      </div>
      <div className='bg-lightGray w-3/4 sm:w-210 h-24 flex justify-center items-center'>
        <p className='text-blue font-bold text-sm'>For help, please contact: 
          <a
            href='mailto:help@intulsa.com'
            className='ml-2'>help@intulsa.com</a>
        </p>
      </div>
    </main>
  )
}
