import { useState } from 'react';
import PropTypes from 'prop-types';
import { IoMdHeartEmpty, IoMdHeart } from 'react-icons/io';
import AuthService from '../../../services/auth';
import { saveJob, saveCompany, saveCandidate } from '../../../services/API';

const VALID_TYPES = ['job', 'company', 'candidate'];

export default function FavoriteButton({ type, data }) {
  console.log(data);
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
  
  const item_id = getIdByType(type, data); // data.bh_id ? data.bh_id : data.id;
  const savedItems = getItemsByType(type);
  console.log(type);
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
    candidate: PropTypes.string,
    status: PropTypes.string,
  }).isRequired
}

function getIdByType(type, data) {
  switch (type) {
    case 'job':
      return data.bh_id ? data.bh_id : data.id;
    case 'company':
      return data.bh_id ? data.bh_id : data.id;
    case 'candidate':
      return data.candidate;
    default:
      return '';
  }
}

function getItemsByType(type) {
  switch (type) {
    case 'job':
      return AuthService.getSavedJobIDs();
    case 'company':
      return AuthService.getSavedCompanyIDs();
    case 'candidate':
      return AuthService.getSavedCandidateIDs();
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
    case 'candidate':
      return await saveCandidate(user_id, item_id);
    default:
      return null;
  }
}