import PropTypes from 'prop-types';
import Pill from '../../assets/icons/pill.svg';

export default function SourceIdentifier( type ) {
  return (<>
    <span className='bg-neutral-300 rounded-xl flex items-center h-8 px-3 py-2 ml-8'>
      <img
        className='w-3 mr-2'
        src={Pill}
      />
      <p className='text-xxs text-zinc-700 font-roboto'>{ renderSwitch(type) }</p>
    </span>
  </>)
}
SourceIdentifier.propTypes = {
  type: PropTypes.string
}

function renderSwitch(type) {
  switch(type['type']) {
    case 'bullhorn':
      return 'Bullhorn Data';
    default:
      return 'Getro Data';
  }
}
