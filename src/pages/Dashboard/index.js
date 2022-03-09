import { Routes, Route } from 'react-router-dom';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';
import SideNav from '../../components/SideNav';
import DashboardSearch from '../../components/DashboardSearch';
import Stats from '../../components/Stats';

export default function Dashboard() {
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  AuthService.protectedRoute();
  return (
    <main className='mt-30 px-20 flex'>
      <SideNav />
      <div className='ml-24'>
        <Routes>
          <Route
            path={ROUTES.dashboard}
            element={<Stats headerStyles={headerStyles} />} />
        </Routes>
        <Stats headerStyles={headerStyles} />
        <h2 className={headerStyles + 'mb-12'}>Recommended for you</h2>
        <DashboardSearch />
      </div>
    </main>
  )
}
