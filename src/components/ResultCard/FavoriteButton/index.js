import { useState } from 'react';
import PropTypes from 'prop-types';
import { IoMdHeartEmpty, IoMdHeart } from 'react-icons/io';
import AuthService from '../../../services/auth';
import { saveJob, saveCompany } from '../../../services/API';

const VALID_TYPES = ['job', 'company', 'candidate'];

export default function FavoriteButton({ type, data }) {
  const item_id = data.bh_id ? data.bh_id : data.id;
  const role = AuthService.getUserRole();
  if ( !AuthService.loggedIn() || role === 'coordinator' ) {
    return null;
  }
  // Return conditions
  const invalidType = !VALID_TYPES.includes(type);
  const isInactiveJob = (type === 'job' && data.status !== 'Active');
  if ( invalidType || isInactiveJob ) {
    return null;
  }
  
  const savedItems = getItemsByType(type);
  const isSaved = savedItems.includes(item_id);
  const { user_id } = AuthService.getProfile();
  const [isFavorite, setIsFavorite] = useState(isSaved);

  const handleFavoriteClick = async () => {
    setIsFavorite(isFavorite => !isFavorite);
    try {
      await saveItemByType(type, user_id, item_id);
    } catch (error) {
      console.log(error);
      setIsFavorite(isFavorite => isFavorite);
    }
  }

  const iconStyles = 'h-10 w-10 fill-white';
  return (
    <div 
      onClick={ handleFavoriteClick }
      className='absolute top-0 right-0 flex justify-center items-center h-14 w-14 bg-royalBlue rounded-bl-2xl rounded-tr-2xl cursor-pointer'
    >
      { isFavorite ? <IoMdHeart className={iconStyles} /> : <IoMdHeartEmpty className={iconStyles} /> }
    </div>
  )
}

FavoriteButton.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    id: PropTypes.string,
    bh_id: PropTypes.string,
    status: PropTypes.string,
  }).isRequired
}

function getItemsByType(type) {
  switch (type) {
    case 'job':
      return AuthService.getSavedJobIDs();
    case 'company':
      return AuthService.getSavedCompanyIDs();
    default:
      return [];
  }
}

async function saveItemByType(type, user_id, item_id) {
  switch (type) {
    case 'job':
      return await saveJob(user_id, item_id);
    case 'company':
      return await saveCompany(user_id, item_id);
    default:
      return null;
  }
}