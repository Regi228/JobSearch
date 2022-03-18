import PropTypes from 'prop-types';
import Header from '../Header';

export default function ReferralCardContent({ data, currentlyChosen }) {
  console.log(currentlyChosen)
  return (
    <>
      <Header 
        title={data.title} 
        isMobile={false} />
      <p className='sm:text-md'>{data.company}</p>
    </>
  )
}

ReferralCardContent.propTypes = {
  data: PropTypes.shape({
    company: PropTypes.string,
    title: PropTypes.string,
  }).isRequired,
  currentlyChosen: PropTypes.bool
}