import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MdLogin } from 'react-icons/md';
import { FaUserEdit } from 'react-icons/fa';
import * as ROUTES from '../../routes';

export default function LoggedOutButtons({ handleOptionClick, stylesObject }) {
  return (<>
    <Link 
      to={ROUTES.login}
      onClick={handleOptionClick}
      className={stylesObject.baseLinkStyles}
    >
      <MdLogin className={stylesObject.iconStyles} />
      <span className={stylesObject.spanStyles}>Login</span>
    </Link>
    <hr className={stylesObject.hrStyles} />
    <Link 
      to={ROUTES.signup}
      onClick={handleOptionClick}
      className={stylesObject.bottomLinkStyles}
    >
      <FaUserEdit className={stylesObject.iconStyles} />
      <span className={stylesObject.spanStyles}>Signup</span>
    </Link>
  </>)
}

LoggedOutButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired,
  stylesObject: PropTypes.object.isRequired
}