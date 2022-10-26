import AssistanceCard from './AssistanceCard';
import gaugeIcon from '../../../assets/icons/gauge.svg';
import PageHeader from '../../../components/PageHeader';
import AdvancedSearch from '../../../features/AdvancedSearch';
import AuthService from '../../../services/auth';

export default function CompanyDashboard() {
  const profile = AuthService.getProfile();

  return (
    <>
      <PageHeader
        headerText={profile.firstname + ' Dashboard'}
        icon={gaugeIcon}
      />
      <AssistanceCard />
      <h2 className='mt-22 font-spaceGrotesk font-semibold text-h5 text-charcoal'>Search</h2>
      <AdvancedSearch />
    </>
  )
}
