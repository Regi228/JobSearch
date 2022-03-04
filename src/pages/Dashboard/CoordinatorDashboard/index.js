import PropTypes from 'prop-types';
import DashboardSearch from '../../../components/DashboardSearch';
import Stats from '../../../components/Stats';

export default function CoordinatorDashboard({ userType }) {
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';
  console.log('CoordinatorDashboard');
  return (
    <>
      <Stats 
        headerStyles={headerStyles} 
        userType={userType}
      />
      <h2 className={headerStyles + 'mb-12'}>Recommended for you</h2>
      <DashboardSearch />
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired,
}