import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  candidateChoices,
  companyChoices,
  coordinatorChoices,
  guestChoices,
  findSelectedFromPath
} from './utils';
import useWindowDimensions from '../../hooks/windowDimensions';
import * as ROUTES from '../../routes';

export default function SideNav({ userType }) {
  const { pathname } = useLocation();
  const hiddenPages = [ ROUTES.login, ROUTES.signup, ROUTES.landingPage ];
  if ( hiddenPages.includes(pathname) ) {
    return null;
  }
  
  const { width } = useWindowDimensions();
  if ( width < 1280 ) {
    return null;
  }
  return (
    <aside className='min-w-120 h-full bg-white border-gray border border-solid rounded-2xl ml-10 vw-1280:ml-20 vw-1280:mr-24'>
      { renderChoices(userType) }
    </aside>
  )
}

SideNav.propTypes = {
  userType: PropTypes.string.isRequired
}

function renderChoice(choice, Icon, selected, index, choicesLength) {
  console.log(selected);
  let choiceLink = '/';
  if (choice !== 'Dashboard') {
    if ( choice === 'My Account' ) {
      choiceLink = ROUTES.profile;
    } else {
      choiceLink += choice.toLowerCase().replace(' ', '-');
    }
  }

  let baseChoiceStyles = 'w-full h-30 flex items-center cursor-pointer border-b border-solid border-smokeGray ';
  const selectedChoice = choice === selected;
  let selectedClass = ' bg-blue text-white ';
  if (index === 0) selectedClass += ' rounded-t-2xl border-t border-solid border-gray'; // round top card if selected
  if (index === choicesLength - 1) {
    selectedClass += ' rounded-b-2xl border-t border-solid border-gray'; // round bottom card if selected
    baseChoiceStyles += ' border-b-0'; // remove border if last card
  }

  const choiceStyles = selectedChoice ? baseChoiceStyles + selectedClass : baseChoiceStyles;
  let iconStyles = 'w-14 h-14 mx-9 ';
  const strokeIcons = ['Add User', 'My Account']; // These icons use stroke, rest use fill
  if ( selectedChoice ) {
    iconStyles += strokeIcons.includes(choice) ? 'stroke-white' : 'fill-white';
  } else {
    iconStyles += strokeIcons.includes(choice) ? 'stroke-blue' : 'fill-blue';
  }
  const choiceTextStyles = 'text-xl mr-9 ' + (selectedChoice ? 'text-white' : 'text-blue');
  return (
    <Link 
      to={choiceLink}
      className={choiceStyles}
      key={choice}
    >
      <Icon 
        className={iconStyles} />
      <p className={choiceTextStyles}>{choice}</p>
    </Link>
  )
}

function renderChoices(userType) {
  let choicesToRender;
  if ( userType === 'coordinator' ) {
    choicesToRender = coordinatorChoices; 
  }
  else if ( userType === 'company' ) {
    choicesToRender = companyChoices;
  }
  else if ( userType === 'candidate' ) {
    choicesToRender = candidateChoices;
  }
  else { // fall back to guest choices
    choicesToRender = guestChoices
  }
  
  const choicesLength = Object.keys(choicesToRender).length;
  const selected = findSelectedFromPath();

  return (<>
    {Object.entries(choicesToRender).map(([choice, Icon], index) => renderChoice(choice, Icon, selected, index, choicesLength))}
  </>)
}