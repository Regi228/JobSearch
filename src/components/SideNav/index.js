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
    <aside className='w-125 h-full bg-white rounded-2xl shadow-resultCardShadow ml-10 xl:ml-20 2xl:mr-24'>
      { renderChoices(userType) }
    </aside>
  )
}

SideNav.propTypes = {
  userType: PropTypes.string.isRequired
}

function renderChoice(choice, Icon, selected, index, choicesLength) {
  const selectedChoice = choice === selected;
  let selectedClass = 'bg-blue text-white ';
  if (index === 0) selectedClass += 'rounded-t-2xl'; // round top card if selected
  if (index === choicesLength - 1) selectedClass += 'rounded-b-2xl'; // round bottom card if selected

  let choiceLink = '/';
  if (choice !== 'Dashboard') {
    choiceLink += choice.toLowerCase().replace(' ', '-');
  }

  return (
    // TODO: add onClick handler (or wrap in Link?)
    <Link 
      to={choiceLink}
      className={'w-125 h-32 flex items-center cursor-pointer ' + (selectedChoice ? selectedClass : '')}
      key={choice}
    >
      <Icon 
        color={selectedChoice ? 'white' : 'black'} 
        className='w-14 h-14 mx-9' />
      <p className='font-spaceGrotesk font-bold text-xl mr-9'>{choice}</p>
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