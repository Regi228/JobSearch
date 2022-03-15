import PropTypes from 'prop-types';

export default function Header({ isMobile, company, location, title }) {
  return (
    <h4 className='text-md text-black70% sm:font-bold sm:text-xl'>{isMobile ? `${company}, ${location}`: title }</h4>
  )
}

Header.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  company: PropTypes.string,
  location: PropTypes.string,
  title: PropTypes.string
}