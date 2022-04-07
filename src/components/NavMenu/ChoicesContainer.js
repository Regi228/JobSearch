import { useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  candidateChoices,
  companyChoices,
  coordinatorChoices,
  guestChoices
} from '../SideNav/utils';
import Choice from './Choice';
import LoggedOutButtons from './LoggedOutButtons';
import LoggedInButtons from './LoggedInButtons';
import useWindowDimensions from '../../hooks/windowDimensions';
import * as ROUTES from '../../routes';

const baseLinkStyles = 'flex items-center w-full h-20 pl-6 bg-white hover:bg-blue text-blue hover:text-white cursor-pointer ';
const topLinkStyles = baseLinkStyles + 'rounded-tl-xl ';
const bottomLinkStyles = baseLinkStyles + 'rounded-b-xl ';
const spanStyles = 'text-xl font-bold font-spaceGrotesk ';
const hrStyles = 'border-blue ';
const iconStyles = 'w-12 h-12 mr-4 ';

const stylesObject = {
  baseLinkStyles,
  topLinkStyles,
  bottomLinkStyles,
  iconStyles,
  spanStyles,
  hrStyles
}

export default function ChoicesContainer(props) {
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
  } else {
    menuChoicesByRole = guestChoices;
  }
  
  return (<>
    { renderRoleChoices({ menuChoicesByRole, handleOptionClick }) }
    { userRole === 'guest' ? 
      <LoggedOutButtons 
        handleOptionClick={handleOptionClick}
        stylesObject={stylesObject} /> 
      :
      <LoggedInButtons 
        handleOptionClick={handleOptionClick}
        stylesObject={stylesObject} />
    }
  </>)
}

ChoicesContainer.propTypes = {
  userRole: PropTypes.string.isRequired,
  handleOptionClick: PropTypes.func.isRequired
}

function renderRoleChoices({ menuChoicesByRole, handleOptionClick }) {
  const { pathname } = useLocation();
  const { width } = useWindowDimensions();

  const forceShowPages = [ ROUTES.login, ROUTES.signup, ROUTES.landingPage ];
  if ( width > 1280 && !forceShowPages.includes(pathname) ) {
    return null;
  }
  return Object.entries(menuChoicesByRole).map( ([key, value], index) => {
    const linkStyles = index === 0 ? topLinkStyles : baseLinkStyles;
    const choiceStylesObject = {
      ...stylesObject,
      linkStyles
    }
    return <Choice
      key={key}
      choice={key}
      Icon={value}
      handleOptionClick={handleOptionClick}
      stylesObject={choiceStylesObject}
    />
  })
}