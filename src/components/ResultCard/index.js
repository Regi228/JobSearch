import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import CandidateCardContent from './CandidateContent';
import JobCompanyCardContent from './JobCompanyContent';
import useWindowDimensions from '../../hooks/windowDimensions';

export default function ResultCard( { type, data } ) {
  const { width } = useWindowDimensions();
  const isMobile = width < 640;

  const articlePadding = type === 'candidate' ? 'sm:py-8' : 'sm:py-12';
  let linkTo = '';
  if ( type === 'candidate' ) {
    linkTo = `/candidates/${data.id}`;
  } else if ( type === 'career' ) {
    linkTo = `/careers/${data.id}`;
  } else if ( type === 'company' ) {
    linkTo = `/companies/${data.id}`;
  }

  return (
    <Link
      to={linkTo}
      className={'flex items-center sm:font-roboto w-full h-44 sm:h-62 shadow-resultCardShadow rounded-2xl cursor-pointer px-6 mb-16 ' + articlePadding}
    >
      <div className='flex h-full justify-center mr-6 w-25%'>
        <img
          src={data.logo || data.profile_img}
          alt={`${data.company} logo`}
          className='object-contain' 
        />
      </div>
      <div className='w-70% font-bold sm:font-normal sm:flex sm:flex-col sm:h-full sm:justify-between'>
        { type === 'candidate' ?
          <CandidateCardContent
            type={type}
            data={data}
            isMobile={isMobile}
          />
          :
          <JobCompanyCardContent
            type={type}
            data={data} 
            isMobile={isMobile}
          />
        }
      </div>
    </Link>
  )
}

ResultCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    id: PropTypes.string.isRequired,
    logo: PropTypes.string,
    profile_img: PropTypes.string,
    company: PropTypes.string,
    location: PropTypes.string,
    title: PropTypes.string,
  }).isRequired
}