import PropTypes from 'prop-types';
import DashboardHeader from '../../../components/DashboardHeader';
import AdvancedSearch from '../../../features/AdvancedSearch';
import Stats from '../../../features/Stats';

export default function CoordinatorDashboard({ userType }) {
  return (
    <>
      <DashboardHeader headerText={`Coordinator Dashboard`} />
      <Stats userType={userType} />
      <AdvancedSearch userType={userType} />
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}