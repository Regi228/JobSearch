import RegistrationForm from '../../../components/RegistrationForm';

export default function AddCandidate() {
  return (
    <div className='flex w-full vw-1280:max-w-400 vw-1280:px-0 3vw-1280:ml-10'>
      <RegistrationForm loggedIn={true}/>
    </div>
  )
}
