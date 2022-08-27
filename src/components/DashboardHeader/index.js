import PropTypes from 'prop-types';
import gaugeIcon from '../../assets/icons/gauge.svg';

export default function DashboardHeader({ headerText }) {
  return (
    <div className='flex items-center mb-5 vw-720:mb-10'>
      <img
        src={ gaugeIcon }
        alt='dashboard icon'
        className='w-16 h-16 mr-10'
      />
      <h1 className='font-spaceGrotesk font-medium text-h2 text-royalBlue'>
        { headerText }
      </h1> 
    </div>
  )
}

DashboardHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
}