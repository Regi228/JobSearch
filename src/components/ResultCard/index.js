import PropTypes from 'prop-types';
import CandidateCardContent from './CandidateContent';
import JobCompanyCardContent from './JobCompanyContent';
import useWindowDimensions from '../../hooks/windowDimensions';

export default function ResultCard( { type, data } ) {
  const { width } = useWindowDimensions();
  const isMobile = width < 640;

  return (
    <article className={'flex items-center sm:font-roboto w-full h-44 sm:h-62 shadow-resultCardShadow rounded-2xl px-6 mb-16 ' + (type === 'candidate' ? 'sm:py-8' : 'sm:py-12')}>
      <div className={'flex h-full justify-center mr-6 ' + (type === 'candidate' ? 'w-25%' : 'w-25%')}>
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
    </article>
  )
}

ResultCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    logo: PropTypes.string,
    profile_img: PropTypes.string,
    company: PropTypes.string,
    location: PropTypes.string,
    title: PropTypes.string,
  }).isRequired
}