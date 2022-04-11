import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import { MdSettings, MdLogout } from 'react-icons/md';

export default function LoggedInButtons({ handleOptionClick, stylesObject }) {
  return (<>
    <Link 
      to={ROUTES.settings}
      onClick={handleOptionClick}
      className={stylesObject.topLinkStyles}
    >
      <MdSettings className={stylesObject.iconStyles} />
      <span className={stylesObject.spanStyles}>Settings</span>
    </Link>
    <hr className={stylesObject.hrStyles} />
    <div 
      id='logout'
      onClick={handleOptionClick}
      className={stylesObject.bottomLinkStyles}
    >
      <MdLogout className={stylesObject.iconStyles} />
      <span className={stylesObject.spanStyles}>Logout</span>
    </div>
  </>)
}

LoggedInButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired,
  stylesObject: PropTypes.object.isRequired
}