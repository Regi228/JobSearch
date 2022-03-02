import AuthService from '../../services/auth';
import DashboardSearch from '../../components/DashboardSearch';
import SideNav from '../../components/SideNav';

export default function Dashboard() {
  
  AuthService.protectedRoute();
  return (
    <main className='mt-30 px-20 flex'>
      <SideNav />
      <div className='ml-24'>
        <h2 className='font-spaceGrotesk font-bold text-h1 text-blue'>Recommended for you</h2>
        <DashboardSearch />
      </div>
    </main>
  )
}
