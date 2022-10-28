import PropTypes from 'prop-types';
import Stats from '../../../features/Stats';
import Home from '../../../assets/icons/home.svg';
import AdvancedSearch from '../../../features/AdvancedSearch';

export default function CandidateDashboard({userType}) {
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-royalBlue ';
  return (
    <>
      <div className='flex items-center justify-start mb-12'>
        <img
          src={Home}
          alt='Home Icon'
        />
        <h1 className='ml-8 text-royalBlue text-lg vw-1280:text-[32px] font-spaceGrotesk'>My Dashboard</h1>
      </div>
      <Stats
        headerStyles={headerStyles}
        userType={userType}
      />
      <h1 className={headerStyles}>Search</h1>
      <AdvancedSearch />
    </>
  )
}
CandidateDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}
