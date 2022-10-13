import PropTypes from 'prop-types';

// Only the headerText will render if no icon is passed
export default function PageHeader({ headerText, icon, IconComponent, classOverride }) {
  return (
    <div className='flex gap-6 vw-768:gap-8 items-center mb-5 vw-720:mb-10'>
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

PageHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
  icon: PropTypes.string,
  IconComponent: PropTypes.elementType,
  classOverride: PropTypes.string
}