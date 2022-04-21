import AuthService from '../../services/auth';
import { Navigate } from 'react-router-dom';
import * as ROUTES from '../../routes';

export default function Profile() {
  if ( !AuthService.loggedIn() ) {
    return <Navigate to={ROUTES.login} />
  }
  return (
    <>
    Profile
    </>
  )
}