import { Navigate } from 'react-router-dom';
import AuthService from '../../../services/auth';
import * as ROUTES from '../../../routes';
import RegistrationForm from '../../../components/RegistrationForm';

export default function AddCandidate() {
  if ( AuthService.getUserRole() !== 'coordinator' ) {
    return <Navigate to={ROUTES.root} />
  }

  return (
    <div className='flex w-full xl:max-w-400 px-15 xl:px-0 3xl:ml-10'>
      <RegistrationForm />
    </div>
  )
}