import { useLocation } from 'react-router-dom';
// import { MdOutlineNotificationsActive as AlertIcon } from 'react-icons/md';
import { ImProfile as ApplicationIcon } from 'react-icons/im';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';
import { BsFillTelephoneFill as ContactIcon } from 'react-icons/bs';
import { FiUserPlus as AddUserIcon } from 'react-icons/fi';
import {
  MdLogout as LogoutIcon,
  MdMailOutline as InvitationIcon,
  MdStars as FavoritesIcon
} from 'react-icons/md';
import {
  RiFolderUserLine as CandidatesIcon,
  RiDashboard3Line as DashboardIcon,
} from 'react-icons/ri';



// Map choices to appropriate icons
export const candidateChoices = {
  'My Dashboard': DashboardIcon,
  'My Profile': CandidatesIcon,
  'Invitations to Apply': InvitationIcon,
  'My Applications': ApplicationIcon,
  'My Favorites': FavoritesIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'Talent.InTulsa.com': ContactIcon,
  'Logout': LogoutIcon,
};
export const companyChoices = {
  'My Dashboard': DashboardIcon,
  'Candidates': CandidatesIcon,
  'My Favorites': FavoritesIcon,
  'Active Careers': CareerIcon,
  'Contact InTulsa': ContactIcon,
  'Logout': LogoutIcon,
};
export const coordinatorChoices = {
  'My Dashboard': DashboardIcon,
  'Candidates': CandidatesIcon,
  'Careers': CareerIcon,
  'Companies': CompanyIcon,
  'My Favorites': FavoritesIcon,
  'Add User': AddUserIcon,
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
    case 'contact':
      return 'Contact InTulsa';
    case 'my-favorites':
      return 'My Favorites';
    default:
      return 'Dashboard';
  }
}
