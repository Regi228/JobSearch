import AuthService from '../../services/auth';
import DashboardSearch from '../../components/DashboardSearch';
import SideNav from '../../components/SideNav';

export default function Dashboard() {
  
  AuthService.protectedRoute();
  return (
    <main className='mt-30 flex'>
      <SideNav />
      <DashboardSearch />
    </main>
  )
}
