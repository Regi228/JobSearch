import DashboardHeader from '../../components/DashboardHeader';
import AdvancedSearch from '../../features/AdvancedSearch';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';

export default function Careers() {
  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader
        headerText='Careers'
        ImageComponent={CareerIcon}
      />
      <AdvancedSearch disabledTabs />
    </section>
  )
}