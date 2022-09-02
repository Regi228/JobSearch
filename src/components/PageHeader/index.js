import PropTypes from 'prop-types';

// Only the headerText will render if no icon is passed
export default function PageHeader({ headerText, icon }) {
  return (
    <div className='flex items-center mb-5 vw-720:mb-10'>
      { icon && (
        <img
          src={ icon }
          alt='header icon'
          className='h-16 mr-10'
        />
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
}