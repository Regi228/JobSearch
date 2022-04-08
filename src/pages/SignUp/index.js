import RegistrationForm from '../../components/RegistrationForm';

// TODO: Terms of Service?
export default function SignUp() {

  return (
    <main className='md:bg-tulsa-3-vert bg-cover bg-center flex justify-center md:pt-24 md:pb-76'>
      <div className='w-full md:w-2/3 max-w-300 bg-white flex justify-center'>
        <RegistrationForm />
      </div>
    </main>
  )
}