import AuthService from '../../services/auth';
import SideNav from '../../components/SideNav';
import TimeframeFilter from '../../components/TimeframeFilter';
import DashboardSearch from '../../components/DashboardSearch';

export default function Dashboard() {
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  const statFilterChoices = [
    'Today',
    'Last 7 Days',
    'Last 14 Days',
    'Last 30 Days',
    'Last 90 Days'
  ]
  AuthService.protectedRoute();
  return (
    <main className='mt-30 px-20 flex'>
      <SideNav />
      <div className='ml-24'>
        <div className='flex items-center mb-12'>
          <h2 className={headerStyles}>Stats</h2>
          <div 
            id='dropdown-container'
            className='relative'
          >
            <TimeframeFilter choices={statFilterChoices} />
          </div>
        </div>
        <h2 className={headerStyles + 'mb-12'}>Recommended for you</h2>
        <DashboardSearch />
      </div>
    </main>
  )
}
