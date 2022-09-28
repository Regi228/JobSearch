import PropTypes from 'prop-types';
import gaugeIcon from '../../assets/icons/gauge.svg';

export default function DashboardHeader({ headerText, image, ImageComponent }) {

  return (
    <div className='flex items-center mb-5 vw-720:mb-10'>
      {
        ImageComponent ?
          <ImageComponent className='w-16 h-16 mr-8 fill-royalBlue' /> :
          <img
            src={ !image ? gaugeIcon : image }
            alt='dashboard icon'
            className='w-16 h-16 mr-10'
          />
      }
      <h1 className='font-spaceGrotesk font-medium text-lg vw-1280:text-[32px] text-royalBlue'>
        { headerText }
      </h1>
    </div>
  )
}

DashboardHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
  image: PropTypes.string,
  ImageComponent: PropTypes.elementType,
}
