import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import inTulsaLogoText from '../../assets/images/intulsa-talent-careers.svg';
import chevronDownBlue from '../../assets/images/down-chevron-blue.svg';
import Notification from '../Notification';
import NavSearch from '../NavSearch';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';
import useWindowDimensions from '../../hooks/windowDimensions';
import {
  candidateChoices,
  companyChoices,
  coordinatorChoices,
  guestChoices,
  findSelectedFromPath
} from '../SideNav/utils';

export default function NavBar() {
  const { width } = useWindowDimensions();

  if ( width < 1280 ) {
    return <NavBarLayout />
  } else {
    return <DesktopNavBarLayout />
  }
}

function NavBarLayout() {
  return (
    <nav className='shadow-md bg-white fixed top-0 left-0 right-0 z-50 '>
      <div className='h-30 px-8 flex justify-between items-center'>
        <Link to={ROUTES.root}>
          <img
            className='basis-2/5 my-8 w-3/4'
            src={inTulsaLogoText}
            alt='logo'
          />
        </Link>
        <NavSearch />
        <Notification imgClass='basis-1/5 ' />
        {/* Nav Menu */}
        <DropdownMenu />
      </div>
      {/* Nav Search */}
    </nav>
  )
}

function DesktopNavBarLayout() {
  return (
    <nav className='h-44 pl-14 pr-10 flex justify-between items-center shadow-md bg-white fixed top-0 left-0 right-0 z-50 test '>
      {/* Logo */}
      <Link to={ROUTES.root}>
        <img
          src={inTulsaLogoText}
          alt='logo'
        />
      </Link>
      {/* Nav Menu */}
      <div className='flex items-center font-spaceGrotesk'>
        <div>
          { renderNavSearch() }
        </div>
        {/* Dropdown Menu */}
        <DropdownMenu />
      </div>
    </nav>
  )
}

function DropdownMenu() {
  const [ isOpen, setIsOpen ] = useState(false);
  const [ firstRender, setFirstRender ] = useState(true);
  const profile = AuthService.getProfile();

  function handleClick() {
    setIsOpen(isOpen => !isOpen);
    if ( firstRender ) {
      setFirstRender(false);
    }
  }

  let chevronStyles = 'h-5 w-7 mx-8 ';
  if ( isOpen ) {
    chevronStyles += 'animate-spin';
  } else if ( !firstRender && !isOpen ) {
    chevronStyles += 'animate-spin-reverse';
  }
  return (
    <div className='relative'>
      <div
        className='flex items-center bg-royalBlue-bg rounded-md cursor-pointer bg-sky-100 pr-3 pl-5 py-4 rounded-lg'
        onClick={handleClick}
      >
        <span className='text-sm text-royalBlue'>{ profile.firstname || 'Firstname' /* Remove conditional when backend returns firstname in JWT */ }</span>
        <img
          src={chevronDownBlue}
          alt='chevron'
          className={chevronStyles}
        />
      </div>
      <DropdownContent isOpen={isOpen} />
    </div>
  )
}
DropdownContent.propTypes = {
  isOpen: PropTypes.bool.isRequired
}

function DropdownContent({ isOpen }) {
  let userType = AuthService.getUserRole();

  if ( !isOpen ) {
    return null;
  }

  return (
    <div className='absolute top-full right-0 top-30 bg-white border-2 border-neutral-500 w-90 rounded-xl '>
      { renderChoices(userType) }
    </div>
  )
}

DropdownContent.propTypes = {
  isOpen: PropTypes.bool.isRequired
}

function renderChoice(choice, Icon, selected, index, choicesLength) {
  let choiceLink = '/';
  if (choice !== 'Dashboard') {
    if ( choice === 'My Account' ) {
      choiceLink = ROUTES.profile;
    } else {
      choiceLink += choice.toLowerCase().replace(' ', '-');
    }
  }

  let baseChoiceStyles = 'w-full h-20 flex items-center cursor-pointer hover:bg-sky-100 transition ease-in-out ';
  const selectedChoice = choice === selected;
  let selectedClass = ' bg-royalBlue text-white ';
  if (index === 0) selectedClass += ' rounded-t-2xl '; // round top card if selected
  if (index === choicesLength - 1) {
    selectedClass += ' rounded-b-2xl border-t border-solid border-midGrey'; // round bottom card if selected
    baseChoiceStyles += ' border-b-0'; // remove border if last card
  }

  if( index === choicesLength - 2 ) baseChoiceStyles += 'border-t-4 border-smokeGray ';

  const choiceStyles = selectedChoice ? baseChoiceStyles + selectedClass : baseChoiceStyles;
  let iconStyles = 'w-10 h-10 mx-9 ';
  const strokeIcons = ['Add User', 'My Account']; // These icons use stroke, rest use fill
  if ( selectedChoice ) {
    iconStyles += strokeIcons.includes(choice) ? 'stroke-white' : 'fill-white';
  } else {
    iconStyles += strokeIcons.includes(choice) ? 'stroke-royalBlue' : 'fill-royalBlue';
  }
  const choiceTextStyles = 'text-sm mr-9 ' + (selectedChoice ? 'text-white' : 'text-royalBlue');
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

function renderNavSearch() {
  const loggedIn = AuthService.loggedIn();

  if ( loggedIn ) {
    return <NavSearch
      placeholder='Search Careers or Companies...' />
  }
  return null;
}
