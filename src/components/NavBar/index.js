import AuthService from '../../services/auth';
import LoggedInNav from './LoggedInNav';
import LoggedOutNav from './LoggedOutNav';

export default function NavBar() {
  if ( AuthService.loggedIn() ) {
    return <LoggedInNav />;
  } else {
    return <LoggedOutNav />;
  }
}