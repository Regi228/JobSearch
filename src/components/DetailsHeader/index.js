import PropTypes from 'prop-types';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';
import { RiFolderUserLine as CandidatesIcon } from 'react-icons/ri';

export default function DetailsHeader({ type }) {
  let Icon = undefined;
  switch(type) {
    case 'candidate':
      Icon = CandidatesIcon;
      break;
    case 'company':
      Icon = CompanyIcon;
      break;
    case 'career':
    default:
      Icon = CareerIcon;
      break;
  }

  const titleCasedType = type.charAt(0).toUpperCase() + type.slice(1);
  const headerText = `${titleCasedType} Details`
  return (
    <div className='flex gap-xl items-center'>
      <Icon className='h-18 w-auto fill-royalBlue' />
      <h1 className='text-h4 vw-480:text-h2 text-royalBlue font-spaceGrotesk font-bold'>{headerText}</h1>
    </div>
  )
}

DetailsHeader.propTypes = {
  type: PropTypes.string.isRequired
}
