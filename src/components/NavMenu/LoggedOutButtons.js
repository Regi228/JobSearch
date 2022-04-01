import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';

const linkStyles = 'flex items-center w-full h-16 pl-6 bg-white hover:bg-blue text-blue hover:text-white cursor-pointer ';
const topLinkStyles = linkStyles + 'rounded-tl-xl';
const bottomLinkStyles = linkStyles + 'rounded-b-xl';
const spanStyles = 'text-md font-bold ';
const hrStyles = 'border-blue ';

export default function LoggedOutButtons(props) {
  const {
    handleOptionClick
  } = props;
  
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
  handleOptionClick: PropTypes.func.isRequired
}