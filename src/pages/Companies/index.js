import PageHeader from '../../components/PageHeader';
import AdvancedSearch from '../../features/AdvancedSearch';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';

export default function Companies() {
  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <PageHeader
        headerText='Companies'
        IconComponent={CompanyIcon}
      />
      <AdvancedSearch disabledTabs />
    </section>
  )
}