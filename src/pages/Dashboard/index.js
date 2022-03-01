import AuthService from '../../services/auth';
import ExploreSearch from '../../components/ExploreSearch';

export default function Dashboard() {
  
  AuthService.protectedRoute();
  return (
    <main className='mt-30'>
      <ExploreSearch />
    </main>
  )
}
