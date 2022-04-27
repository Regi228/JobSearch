import RegistrationForm from '../../components/RegistrationForm';

// TODO: Terms of Service?
export default function SignUp() {

  return (
    <main className='vw-768:bg-tulsa-3-vert bg-cover bg-center flex justify-center vw-768:pt-24 vw-768:pb-76'>
      <div className='w-full vw-768:w-2/3 max-w-300 bg-white flex justify-center'>
        <RegistrationForm />
      </div>
    </main>
  )
}