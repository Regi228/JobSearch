import AuthService from '../../services/auth';
import ExploreSearch from '../../components/ExploreSearch';
import SideNav from '../../components/SideNav';

export default function Dashboard() {
  
  AuthService.protectedRoute();
  return (
    <main className='mt-30 flex'>
      <SideNav />
      <ExploreSearch />
    </main>
  )
}
