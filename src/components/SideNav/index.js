import { useLocation } from 'react-router-dom';
import { MdOutlineHome as DashboardIcon } from 'react-icons/md';
import { MdOutlineNotificationsActive as AlertIcon } from 'react-icons/md';
import { ImProfile as ApplicationIcon } from 'react-icons/im';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';

// Map choices to appropriate icons
const candidateChoices = {
  'Dashboard': DashboardIcon,
  'Applications': ApplicationIcon,
  'Saved Careers': CareerIcon,
  'Saved Companies': CompanyIcon,
  'Alerts': AlertIcon,
};
const companyChoices = {
  'Dashboard': DashboardIcon,
  'Saved Candidates': ApplicationIcon,
  'Active Careers': CareerIcon,
  'Alerts': AlertIcon,
};
const coordinatorChoices = {
  'Dashboard': DashboardIcon,
  'Candidates': ApplicationIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'Alerts': AlertIcon,
};

function findSelectedFromPath() {
  const path = useLocation().pathname;
  switch (path.split('/')[1]) {
    case 'dashboard':
      return 'Dashboard';
    case 'applications':
      return 'Applications';
    case 'saved-careers':
      return 'Saved Careers';
    case 'saved-companies':
      return 'Saved Companies';
    case 'saved-candidates':
      return 'Saved Candidates';
    case 'active-careers':
      return 'Active Careers';
    case 'careers':
      return 'Careers';
    case 'companies':
      return 'Companies';
    case 'alerts': //fall-through
    default:
      return 'Alerts';
  }
}

function renderChoices(userType) {
  const choicesToRender = userType === 'coordinator' ? coordinatorChoices : userType === 'company' ? companyChoices : candidateChoices; // fall back to candidate choices
  const choicesLength = Object.keys(choicesToRender).length;
  const selected = findSelectedFromPath();

  return (<>
    {Object.entries(choicesToRender).map(([choice, Icon], idx) => renderChoice(choice, Icon, selected, idx, choicesLength))}
  </>)
}

function renderChoice(choice, Icon, selected, idx, choicesLength) {
  const selectedChoice = choice === selected;
  let selectedClass = 'bg-blue text-white ';
  if (idx === 0) selectedClass += 'rounded-t-2xl';
  if (idx === choicesLength - 1) selectedClass += 'rounded-b-2xl';

  return (
    <div 
      className={'w-full h-32 flex items-center ' + (selectedChoice ? selectedClass : '')}
      key={choice}
    >
      <Icon 
        color={selectedChoice ? 'white' : 'black'} 
        className='w-14 h-14 mx-9' />
      <p className='font-bold text-xl'>{choice}</p>
    </div>
  )
}

export default function SideNav() {
  // TODO: Get user type from AuthService
  const userType = 'candidate';

  return (
    <div className='w-120 h-full bg-white mx-3.5% rounded-2xl shadow-resultCardShadow'>
      { renderChoices(userType) }
    </div>
  )
}