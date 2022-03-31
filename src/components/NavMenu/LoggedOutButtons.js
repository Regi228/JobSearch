import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';

export default function LoggedOutButtons(props) {
  const {
    handleOptionClick,
    topLinkStyles,
    bottomLinkStyles,
    spanStyles,
    hrStyles } = props;
  
  return (<>
    <Link 
      to={ROUTES.login}
      onClick={handleOptionClick}
      className={topLinkStyles}
    >
      <span className={spanStyles}>Login</span>
    </Link>
    <hr className={hrStyles} />
    <Link 
      to={ROUTES.signup}
      onClick={handleOptionClick}
      className={bottomLinkStyles}
    >
      <span className={spanStyles}>Signup</span>
    </Link>
  </>)
}

LoggedOutButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired,
  topLinkStyles: PropTypes.string,
  bottomLinkStyles: PropTypes.string,
  spanStyles: PropTypes.string,
  hrStyles: PropTypes.string,
}