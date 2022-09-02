import PropTypes from 'prop-types';

// Only the headerText will render if no iconSrc is passed
export default function PageHeader({ headerText, iconSrc }) {
  return (
    <div className='flex items-center mb-5 vw-720:mb-10'>
      { iconSrc && (
        <img
          src={ iconSrc }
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
  iconSrc: PropTypes.string,
}