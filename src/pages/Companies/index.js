import DashboardHeader from '../../components/DashboardHeader';
import AdvancedSearch from '../../features/AdvancedSearch';

export default function Companies() {
  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Companies' />
      <AdvancedSearch disabledTabs />
    </section>
  )
}