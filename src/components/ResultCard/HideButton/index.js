import PropTypes from 'prop-types';
import { BiHide } from 'react-icons/bi';
import { toggleHideJob } from '../../../services/API';
import AuthService from '../../../services/auth';

export default function HideButton({ type, data, setIsHidden }) {
  const role = AuthService.getUserRole();
  if ( role !== 'coordinator' || type !== 'job' ) {
    return null;
  }
  
  async function handleClick() {
    console.log(`Hiding job ${data.id}...`);
    setIsHidden(true);
    const result = await toggleHideJob(data.id);
    console.log(result);
  }

  return (
    <BiHide 
      className='absolute top-2 right-2 h-12 w-12 fill-black50% cursor-pointer'
      onClick={ handleClick }
    />
  )
}

HideButton.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.object,
  setIsHidden: PropTypes.func,
}