import AuthService from '../../services/auth';
import ExploreSearch from '../../components/ExploreSearch';
import { 
  MdOutlineHome as DashboardIcon,
  MdOutlineNotificationsActive as AlertIcon
} from 'react-icons/md';
import { ImProfile as ApplicationIcon } from 'react-icons/im';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';

function SideNav() {
  return (
    <div className='w-120 h-full bg-white'>
      <div className='w-full h-32 flex'>
        <DashboardIcon 
          color={'black'} 
          className='w-12 h-12' />
        <p className='font-bold text-xl'>Dashboard</p>
      </div>
      <div className='w-full h-32 flex'>
        <ApplicationIcon 
          color={'black'} 
          className='w-12 h-12' />
        <p className='font-bold text-xl'>Applications</p>
      </div>
      <div className='w-full h-32 flex'>
        <CareerIcon 
          color={'black'} 
          className='w-12 h-12' />
        <p className='font-bold text-xl'>Saved Careers</p>
      </div>
      <div className='w-full h-32 flex'>
        <CompanyIcon 
          color={'black'} 
          className='w-12 h-12' />
        <p className='font-bold text-xl'>Saved Companies</p>
      </div>
      <div className='w-full h-32 flex'>
        <AlertIcon 
          color={'black'} 
          className='w-12 h-12' />
        <p className='font-bold text-xl'>Alerts</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  
  AuthService.protectedRoute();
  return (
    <main className='mt-30 flex'>
      <SideNav />
      <ExploreSearch />
    </main>
  )
}
