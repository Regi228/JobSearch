import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import CandidateCardContent from './CandidateContent';
import JobCardContent from './JobContent';
import CompanyCardContent from './CompanyContent';
import FavoriteButton from './FavoriteButton';
import HideButton from './HideButton';
import useWindowDimensions from '../../hooks/windowDimensions';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import * as ROUTES from '../../routes';
import { pluralizedTypes } from '../../utils/constants';
import { formatAvatarUrl } from '../../utils/formatFunctions';
import urlDecode from '../../utils/urlDecode';
import { appendPathToBaseUrl } from '../../services/API';

export default function ResultCard( { type, data } ) {
  let id = '';
  if ( type === 'company' ) {
    id = data.bh_id;
  } else {
    id = data.id ? data.id : data.bh_id
  }
  const { width } = useWindowDimensions();
  const isMobile = width < 640;
  const hidden = data.hidden ? data.hidden : false;
  const [ isHidden, setIsHidden ] = useState(hidden);

  let linkStyles = 'flex items-center vw-640:font-roboto w-full h-44 vw-640:h-62 shadow-resultCardShadow bg-white rounded-2xl cursor-pointer px-6 mb-16 vw-640:py-8 ';
  const isInactiveJob = type === 'job' && data.status !== 'Active';
  if ( isInactiveJob ) {
    linkStyles += 'bg-lightGray ';
  }

  let linkTo = '';
  let pluralizedType = pluralizedTypes[type];
  let route = ROUTES[pluralizedType]
  linkTo += `${route}/${id}`;

  if ( isHidden ) {
    return null;
  }
  return (
    <div className='relative w-full'>
      <Link
        to={ linkTo }
        className={ linkStyles }
      >
        <div className='flex h-full justify-center mr-6 w-25% py-4'>
          { renderCardImage(type, data) }
        </div>
        <div className='w-70% font-bold vw-640:font-normal vw-640:flex vw-640:flex-col vw-640:h-full vw-640:justify-between'>
          { renderCardContent( type, data, isMobile ) }
        </div>
      </Link>
      <FavoriteButton
        type={type}
        data={data} />
      <HideButton
        type={type}
        data={data}
        setIsHidden={setIsHidden} />
    </div>
  )
}

ResultCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    id: PropTypes.string,
    bh_id: PropTypes.string,
    status: PropTypes.string,
    hidden: PropTypes.bool,
  }).isRequired
}

function renderCardContent(type, data, isMobile) {
  if ( type === 'candidate' || type === 'candidates' ) {
    return <CandidateCardContent
      type={type}
      data={data}
      isMobile={isMobile}
    />
  } else if ( type === 'job' || type === 'jobs' ) {
    return <JobCardContent
      type={type}
      data={data} 
      isMobile={isMobile}
    />
  } else if ( type === 'company' || type === 'companies' ) {
    return <CompanyCardContent
      type={type}
      data={data} 
      isMobile={isMobile}
    />
  }
}

function renderCardImage(type, data) {
  if ( type === 'candidate' || type === 'candidates' ) {
    const avatarUrl = formatAvatarUrl(data.avatar, data.firstname, data.lastname);
    const formattedAvatarUrl = appendPathToBaseUrl(avatarUrl);
    const altText = `${data.id} icon`;
    return <img
      src={ formattedAvatarUrl }
      alt={ altText }
      className='object-contain' 
    />
  } else if ( type === 'job' || type === 'jobs' ) {
    if ( data.company_logo ) {
      const altText = `${data.company_name} logo`;
      return <img
        src={ data.company_logo }
        alt={ altText }
        className='object-contain' 
      />
    }
    return <CareerIcon className='h-full w-full fill-royalBlue' />
  } else if ( type === 'company' || type === 'companies' ) {
    if ( !data.logo ) {
      return <CompanyIcon className='h-full w-full'/>;
    }
    const altText = `${data.name} logo`;
    const urlEncodeFix = urlDecode(data.logo);
    return <img
      src={ urlEncodeFix }
      alt={ altText }
      className='object-contain' 
    />
  }
}