import AuthService from '../../services/auth';
import LoggedInNav from './LoggedInNav';
import LoggedOutNav from './LoggedOutNav';

// TODO: Logged In Nav (see Figma Candidate View - Logged In - Dashboard)

export default function NavBar() {
  if ( AuthService.loggedIn() ) {
    return <LoggedInNav />;
  } else {
    return <LoggedOutNav />;
  }
}