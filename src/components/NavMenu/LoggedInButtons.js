import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../routes';
import {
  candidateChoices,
  companyChoices,
  coordinatorChoices
} from '../SideNav/utils';
import { MdSettings, MdLogout } from 'react-icons/md';
import useWindowDimensions from '../../hooks/windowDimensions';

const linkStyles = 'flex items-center w-full h-20 pl-6 bg-white hover:bg-blue text-blue hover:text-white cursor-pointer ';
const topLinkStyles = linkStyles + 'rounded-tl-xl ';
const bottomLinkStyles = linkStyles + 'rounded-b-xl ';
const spanStyles = 'text-xl font-bold font-spaceGrotesk ';
const hrStyles = 'border-blue ';
const iconStyles = 'w-12 h-12 mr-4 ';

export default function LoggedInButtons(props) {
  const {
    userRole,
    handleOptionClick } = props;

  let menuChoicesByRole = {};
  if (userRole === 'candidate') {
    menuChoicesByRole = candidateChoices;
  } else if (userRole === 'company') {
    menuChoicesByRole = companyChoices;
  } else if (userRole === 'coordinator') {
    menuChoicesByRole = coordinatorChoices;
  } 
  
  return (<>
    <RoleChoices
      menuChoicesByRole={menuChoicesByRole}
      handleOptionClick={handleOptionClick}
    />
    <Link 
      to={ROUTES.settings}
      onClick={handleOptionClick}
      className={topLinkStyles}
    >
      <MdSettings className={iconStyles} />
      <span className={spanStyles}>Settings</span>
    </Link>
    <hr className={hrStyles} />
    <div 
      id='logout'
      onClick={handleOptionClick}
      className={bottomLinkStyles}
    >
      <MdLogout className={iconStyles} />
      <span className={spanStyles}>Logout</span>
    </div>
  </>)
}

LoggedInButtons.propTypes = {
  userRole: PropTypes.string.isRequired,
  handleOptionClick: PropTypes.func.isRequired
}

function RoleChoices({ menuChoicesByRole, handleOptionClick }) {
  const { width } = useWindowDimensions();

  if ( width > 1280 ) {
    return null;
  }
  return Object.entries(menuChoicesByRole).map( ([key, value], index) => {
    const styles = index === 0 ? topLinkStyles : linkStyles;
    return renderChoice(key, value, handleOptionClick, styles)
  })
}

RoleChoices.propTypes = {
  menuChoicesByRole: PropTypes.object.isRequired, // Object changes shape significantly depending on role, object seems a better use case than shape in this context
  handleOptionClick: PropTypes.func.isRequired
}

function renderChoice(choice, Icon, handleOptionClick, styles) {

  let choiceLink = '/';
  if (choice !== 'Dashboard') {
    choiceLink += choice.toLowerCase().replace(' ', '-');
  }

  return (
    <div key={choice}>
      <Link 
        to={choiceLink}
        className={styles}
        onClick={handleOptionClick}
      >
        <Icon className={iconStyles} />
        <span className={spanStyles}>{choice}</span>
      </Link>
      <hr className={hrStyles} />
    </div>
  )
}