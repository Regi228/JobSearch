import PageHeader from '../../components/PageHeader';
import AdvancedSearch from '../../features/AdvancedSearch';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdSearch as SearchIcon } from 'react-icons/md';

import AuthService from '../../services/auth';


export default function Careers() {
  let userType = AuthService.getUserRole();
  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <PageHeader
        headerText={userType === 'coordinator' ? 'Careers List' : 'Search Results'}
        IconComponent={userType === 'coordinator' ? CareerIcon : SearchIcon}
        backButton={true}
      />
      <AdvancedSearch disabledTabs />
    </section>
  )
}
