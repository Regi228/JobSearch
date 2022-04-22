import { useLocation } from 'react-router-dom';
import { MdOutlineHome as DashboardIcon } from 'react-icons/md';
import { MdOutlineNotificationsActive as AlertIcon } from 'react-icons/md';
import { ImProfile as ApplicationIcon } from 'react-icons/im';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';
import { FaRegUserCircle as UserIcon } from 'react-icons/fa';

// Map choices to appropriate icons
export const candidateChoices = {
  'Dashboard': DashboardIcon,
  'Applications': ApplicationIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'Saved Careers': CareerIcon,
  'Saved Companies': CompanyIcon,
  'Alerts': AlertIcon,
};
export const companyChoices = {
  'Dashboard': DashboardIcon,
  'Candidates': UserIcon,
  'Saved Candidates': ApplicationIcon,
  'Active Careers': CareerIcon,
  'Alerts': AlertIcon,
};
export const coordinatorChoices = {
  'Dashboard': DashboardIcon,
  'Candidates': ApplicationIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'Add User': UserIcon,
  'Alerts': AlertIcon,
};
export const guestChoices = {
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
};

export function findSelectedFromPath() {
  // TODO: ENHANCEMENT: Just split at the dashes in the pathname and capitalize each word
  const path = useLocation().pathname;
  switch (path.split('/')[1]) {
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