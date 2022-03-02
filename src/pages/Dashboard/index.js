import AuthService from '../../services/auth';
import DashboardSearch from '../../components/DashboardSearch';
import SideNav from '../../components/SideNav';

export default function Dashboard() {
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue mb-12';

  AuthService.protectedRoute();
  return (
    <main className='mt-30 px-20 flex'>
      <SideNav />
      <div className='ml-24'>
        <div>
          <h2 className={headerStyles}>Stats</h2>
        </div>
        <h2 className={headerStyles}>Recommended for you</h2>
        <DashboardSearch />
      </div>
    </main>
  )
}
