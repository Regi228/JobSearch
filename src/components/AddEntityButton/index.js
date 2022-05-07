import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { MdAddCircle } from 'react-icons/md';
import AuthService from '../../services/auth';

export default function AddEntityButton({ entity, route }) {
  // Hide the button amongst the shadows if user is a guest or candidate
  const role = AuthService.getUserRole();
  if ( role === 'guest' || role === 'candidate' ) {
    return null;
  }

  const addButtonClass = 'w-110 h-40 bg-royalBlue rounded-2xl flex items-center px-6';
  const addButtonTextClass = 'text-white text-xl font-bold font-spaceGrotesk';

  return (
    <Link 
      className={ addButtonClass }
      to={ route }
    >
      <MdAddCircle className='w-24 h-24 fill-white mr-8' />
      <span className={ addButtonTextClass }>Add { entity }</span>
    </Link>
  )
}

AddEntityButton.propTypes = {
  entity: PropTypes.string.isRequired,
  route: PropTypes.string,
}