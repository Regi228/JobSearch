import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';

export default function LoggedInButtons(props) {
  const {
    handleOptionClick,
    topLinkStyles,
    bottomLinkStyles,
    spanStyles,
    hrStyles } = props;
  
  return (<>
    <Link 
      to={ROUTES.settings}
      onClick={handleOptionClick}
      className={topLinkStyles}
    >
      <span className={spanStyles}>Settings</span>
    </Link>
    <hr className={hrStyles} />
    <div 
      id='logout'
      onClick={handleOptionClick}
      className={bottomLinkStyles}
    >
      <span className={spanStyles}>Logout</span>
    </div>
  </>)
}

LoggedInButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired,
  topLinkStyles: PropTypes.string,
  bottomLinkStyles: PropTypes.string,
  spanStyles: PropTypes.string,
  hrStyles: PropTypes.string,
}