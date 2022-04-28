import { useLocation } from 'react-router-dom';
import { MdOutlineNotificationsActive as AlertIcon } from 'react-icons/md';
import { ImProfile as ApplicationIcon } from 'react-icons/im';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';
import { 
  FiUserPlus as AddUserIcon,
  FiHome as AccountIcon 
} from 'react-icons/fi';
import { MdLogout as LogoutIcon } from 'react-icons/md';
import { 
  RiFolderUserLine as CandidatesIcon,
  RiDashboard3Line as DashboardIcon,
} from 'react-icons/ri';

// Map choices to appropriate icons
export const candidateChoices = {
  'My Account': AccountIcon,
  'Dashboard': DashboardIcon,
  'Applications': ApplicationIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'Saved Careers': CareerIcon,
  'Saved Companies': CompanyIcon,
  'Alerts': AlertIcon,
  'Logout': LogoutIcon,
};
export const companyChoices = {
  'My Account': AccountIcon,
  'Dashboard': DashboardIcon,
  'Candidates': CandidatesIcon,
  'Saved Candidates': ApplicationIcon,
  'Active Careers': CareerIcon,
  'Alerts': AlertIcon,
  'Logout': LogoutIcon,
};
export const coordinatorChoices = {
  'My Account': AccountIcon,
  'Dashboard': DashboardIcon,
  'Candidates': CandidatesIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'Add User': AddUserIcon,
  'Alerts': AlertIcon,
  'Logout': LogoutIcon,
};
export const guestChoices = {
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
};

export function findSelectedFromPath() {
  // TODO: ENHANCEMENT: Just split at the dashes in the pathname and capitalize each word
  const path = useLocation().pathname;
  switch (path.split('/')[1]) {
    case 'profile':
      return 'My Account';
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
    case 'candidates':
      return 'Candidates';
    case 'careers':
      return 'Careers';
    case 'companies':
      return 'Companies';
    case 'add-user':
      return 'Add User';
    case 'alerts':
      return 'Alerts';
    default:
      return 'Dashboard';
  }
}