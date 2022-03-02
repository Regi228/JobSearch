import { 
  MdOutlineHome as DashboardIcon,
  MdOutlineNotificationsActive as AlertIcon
} from 'react-icons/md';
import { ImProfile as ApplicationIcon } from 'react-icons/im';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';

export default function SideNav() {
  
  return (
    <div className='w-120 h-full bg-white mx-3.5% rounded-2xl shadow-resultCardShadow'>
      <div className='w-full h-32 flex items-center'>
        <DashboardIcon 
          color={'black'} 
          className='w-14 h-14 mx-9' />
        <p className='font-bold text-xl'>Dashboard</p>
      </div>
      <div className='w-full h-32 flex items-center'>
        <ApplicationIcon 
          color={'black'} 
          className='w-12 h-12 mx-10' />
        <p className='font-bold text-xl'>Applications</p>
      </div>
      <div className='w-full h-32 flex items-center'>
        <CareerIcon 
          color={'black'} 
          className='w-12 h-12 mx-10' />
        <p className='font-bold text-xl'>Saved Careers</p>
      </div>
      <div className='w-full h-32 flex items-center'>
        <CompanyIcon 
          color={'black'} 
          className='w-12 h-12 mx-10' />
        <p className='font-bold text-xl'>Saved Companies</p>
      </div>
      <div className='w-full h-32 flex items-center'>
        <AlertIcon 
          color={'black'} 
          className='w-12 h-12 mx-10' />
        <p className='font-bold text-xl'>Alerts</p>
      </div>
    </div>
  )
}