import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

export default function DesktopHeader(props) {
  const {
    headerText,
    icon,
    IconComponent,
    classOverride,
    colorizeStroke,
    backButton
  } = props;
  const navigate = useNavigate();

  let addOnIconClasses = '';
  addOnIconClasses += colorizeStroke ? ' stroke-royalBlue ' : ' fill-royalBlue ';
  if ( classOverride ) addOnIconClasses += classOverride;
  return (
    <div className='mb-10 pt-18'>
      <div className='flex gap-8 items-center'>
        { icon && (
          <img
            src={ icon }
            alt='header icon'
            className={ 'h-16 ' + addOnIconClasses }
          />
        )}
        { IconComponent && (
          <IconComponent className={ 'h-16 w-16 ' + addOnIconClasses } />
        )}
        <h1 className='font-spaceGrotesk font-medium text-h2 text-royalBlue'>
          { headerText }
        </h1> 
      </div>
      { backButton && (
        <button
          className='text-lg text-royalBlue underline'
          onClick={() => navigate(-1)}
        >
          {'< Go Back'}
        </button>
      )}
    </div>
  )
}

DesktopHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
  icon: PropTypes.string,
  IconComponent: PropTypes.elementType,
  classOverride: PropTypes.string,
  colorizeStroke: PropTypes.bool,
  backButton: PropTypes.bool
}