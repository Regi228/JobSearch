import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import CandidateCardContent from './CandidateContent';
import JobCardContent from './JobContent';
import CompanyCardContent from './CompanyContent';
import useWindowDimensions from '../../hooks/windowDimensions';
import { BsBuilding as CompanyIcon } from 'react-icons/bs';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { IoMdHeartEmpty, IoMdHeart } from 'react-icons/io';
import * as ROUTES from '../../routes';
import { pluralizedTypes } from '../../utils/constants';
import AuthService from '../../services/auth';
import urlDecode from '../../utils/urlDecode';
import { saveJob } from '../../services/API';

export default function ResultCard( { type, data } ) {
  const { width } = useWindowDimensions();
  const isMobile = width < 640;

  const articlePadding = type === 'candidate' ? 'sm:py-8 ' : 'sm:py-12 ';
  let linkStyles = 'flex items-center sm:font-roboto w-full h-44 sm:h-62 shadow-resultCardShadow rounded-2xl cursor-pointer px-6 mb-16 ' + articlePadding;
  const isInactiveJob = type === 'job' && data.status !== 'Active';
  if ( isInactiveJob ) {
    linkStyles += 'bg-lightGray ';
  }

  let linkTo = '';
  let pluralizedType = pluralizedTypes[type];
  let route = ROUTES[pluralizedType]
  linkTo += `${route}/${data.id}`;

  return (
    <div className='relative w-full'>
      <Link
        to={ linkTo }
        className={ linkStyles }
      >
        <div className='flex h-full justify-center mr-6 w-25%'>
          { renderCardImage(type, data) }
        </div>
        <div className='w-70% font-bold sm:font-normal sm:flex sm:flex-col sm:h-full sm:justify-between'>
          { renderCardContent( type, data, isMobile ) }
        </div>
      </Link>
      <FavoriteButton
        type={type}
        data={data} 
        isMobile={isMobile} />
    </div>
  )
}

ResultCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    id: PropTypes.string.isRequired,
    logo: PropTypes.string,
    avatar_url: PropTypes.string,
    company: PropTypes.string,
    location: PropTypes.string,
    title: PropTypes.string,
    status: PropTypes.string,
  }).isRequired
}

function renderCardContent(type, data, isMobile) {
  if ( type === 'candidate' ) {
    return <CandidateCardContent
      type={type}
      data={data}
      isMobile={isMobile}
    />
  } else if ( type === 'job' ) {
    return <JobCardContent
      type={type}
      data={data} 
      isMobile={isMobile}
    />
  } else if ( type === 'company' ) {
    return <CompanyCardContent
      type={type}
      data={data} 
      isMobile={isMobile}
    />
  }
}

function renderCardImage(type, data) {
  if ( type === 'candidate' ) {
    const altText = `${data.avatar_url} icon`;
    return <img
      src={ data.avatar_url }
      alt={ altText }
      className='object-contain' 
    />
  } else if ( type === 'job' ) {
    if ( data.logo ) {
      const altText = `${data.logo} logo`;
      return <img
        src={ data.logo }
        alt={ altText }
        className='object-contain' 
      />
    }
    return <CareerIcon className='h-full w-full fill-blue' />
  } else if ( type === 'company' ) {
    const companySource = data.id.slice(0, 3) === 'bl-' ? 'bullhorn' : 'getro';
    if ( companySource === 'bullhorn' ) {
      return <CompanyIcon className='h-full w-full'/>;
    } else {
      const altText = `${data.logo_url} logo`;
      const urlEncodeFix = urlDecode(data.logo_url);
      return <img
        src={ urlEncodeFix }
        alt={ altText }
        className='object-contain' 
      />
    }
  }
}

function FavoriteButton({ type, data, isMobile }) {
  const isJob = type === 'job';
  const isInactiveJob = isJob && data.status !== 'Active';
  if ( !isJob || isInactiveJob || isMobile ) {
    return null;
  }
  const { user_id } = AuthService.getProfile();
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = async () => {
    setIsFavorite(!isFavorite);
    const job_id = data.id;
    try {
      await saveJob(user_id, job_id);
    } catch (error) {
      console.log(error);
    }
  }

  if ( type === 'job' && !isMobile ) {
    const iconStyles = 'h-10 w-10 fill-white';
    return (
      <div 
        onClick={ handleFavoriteClick }
        className='absolute top-0 right-0 flex justify-center items-center h-14 w-14 bg-blue rounded-bl-2xl rounded-tr-2xl'
      >
        { isFavorite ? <IoMdHeart className={iconStyles} /> : <IoMdHeartEmpty className={iconStyles} /> }
      </div>
    )
  }
}

FavoriteButton.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    id: PropTypes.string.isRequired,
    status: PropTypes.string,
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}