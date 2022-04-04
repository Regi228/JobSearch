import PropTypes from 'prop-types';
import urlDecode from '../../../utils/urlDecode';

export default function Header({ isMobile, company, location, title }) {
  const decodedTitle = urlDecode(title);
  return (
    <h4 className='text-md text-black70% font-bold sm:text-xl'>{isMobile ? `${company}, ${location}`: decodedTitle }</h4>
  )
}

Header.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  company: PropTypes.string,
  location: PropTypes.string,
  title: PropTypes.string
}