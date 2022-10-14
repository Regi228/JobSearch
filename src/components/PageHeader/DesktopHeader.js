import PropTypes from 'prop-types';

export default function DesktopHeader(props) {
  const { headerText, icon, IconComponent, classOverride } = props;

  return (
    <div className='flex gap-8 items-center mb-10'>
      { icon && (
        <img
          src={ icon }
          alt='header icon'
          className={ classOverride ? classOverride : 'h-16' }
        />
      )}
      { IconComponent && (
        <IconComponent className={ classOverride ? classOverride : 'h-16 w-16 fill-royalBlue'} />
      )}
      <h1 className='font-spaceGrotesk font-medium text-h2 text-royalBlue'>
        { headerText }
      </h1> 
    </div>
  )
}

DesktopHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
  icon: PropTypes.string,
  IconComponent: PropTypes.elementType,
  classOverride: PropTypes.string
}