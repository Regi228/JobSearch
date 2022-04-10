import PropTypes from 'prop-types';

export default function UnlabeledContent({ contentText }) {
  return <p className='text-xl'>{contentText}</p>
}

UnlabeledContent.propTypes = {
  contentText: PropTypes.string,
}