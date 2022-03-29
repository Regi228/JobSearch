import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import CandidateCardContent from './CandidateContent';
import JobCardContent from './JobContent';
import CompanyCardContent from './CompanyContent';
import useWindowDimensions from '../../hooks/windowDimensions';
import * as ROUTES from '../../routes';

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

export default function ResultCard( { type, data } ) {
  const { width } = useWindowDimensions();
  const isMobile = width < 640;

  const articlePadding = type === 'candidate' ? 'sm:py-8' : 'sm:py-12';
  const linkStyles = 'flex items-center sm:font-roboto w-full h-44 sm:h-62 shadow-resultCardShadow rounded-2xl cursor-pointer px-6 mb-16 ' + articlePadding;
  const cardImage = data.logo || data.avatar_url;
  const altText = `${data.company} logo`;
  
  let linkTo = '';
  if ( type === 'candidate' ) {
    linkTo = ROUTES.candidates + '/' + data.id;
  } else if ( type === 'job' ) {
    linkTo = ROUTES.careers + '/' + data.id;
  } else if ( type === 'company' ) {
    linkTo = ROUTES.companies + '/' + data.id;
  }

  return (
    <Link
      to={ linkTo }
      className={ linkStyles }
    >
      <div className='flex h-full justify-center mr-6 w-25%'>
        <img
          src={ cardImage }
          alt={ altText }
          className='object-contain' 
        />
      </div>
      <div className='w-70% font-bold sm:font-normal sm:flex sm:flex-col sm:h-full sm:justify-between'>
        { renderCardContent( type, data, isMobile ) }
      </div>
    </Link>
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
  }).isRequired
}