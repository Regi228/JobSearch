import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MdLogin } from 'react-icons/md';
import { FaUserEdit } from 'react-icons/fa';
import * as ROUTES from '../../routes';

const linkStyles = 'flex items-center w-full h-20 pl-6 bg-white hover:bg-blue text-blue hover:text-white cursor-pointer ';
const topLinkStyles = linkStyles + 'rounded-tl-xl ';
const bottomLinkStyles = linkStyles + 'rounded-b-xl ';
const spanStyles = 'text-xl font-bold font-spaceGrotesk ';
const hrStyles = 'border-blue ';
const iconStyles = 'w-12 h-12 mr-4 ';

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
      <MdLogin className={iconStyles} />
      <span className={spanStyles}>Login</span>
    </Link>
    <hr className={hrStyles} />
    <Link 
      to={ROUTES.signup}
      onClick={handleOptionClick}
      className={bottomLinkStyles}
    >
      <FaUserEdit className={iconStyles} />
      <span className={spanStyles}>Signup</span>
    </Link>
  </>)
}

LoggedOutButtons.propTypes = {
  handleOptionClick: PropTypes.func.isRequired
}