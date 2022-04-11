import { useState } from 'react';
import PropTypes from 'prop-types';
import { IoMdHeartEmpty, IoMdHeart } from 'react-icons/io';
import AuthService from '../../../services/auth';
import { saveJob } from '../../../services/API';

export default function FavoriteButton({ type, data, isMobile }) {
  if ( !AuthService.loggedIn() ) {
    return null;
  }
  // Return conditions
  const isJob = type === 'job';
  const isInactiveJob = isJob && data.status !== 'Active';
  if ( !isJob || isInactiveJob || isMobile ) {
    return null;
  }

  const { user_id } = AuthService.getProfile();
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = async () => {
    setIsFavorite(!isFavorite);
    const job_id = data.id;
    try {
      await saveJob(user_id, job_id);
    } catch (error) {
      console.log(error);
    }
  }

  const iconStyles = 'h-10 w-10 fill-white';
  return (
    <div 
      onClick={ handleFavoriteClick }
      className='absolute top-0 right-0 flex justify-center items-center h-14 w-14 bg-blue rounded-bl-2xl rounded-tr-2xl cursor-pointer'
    >
      { isFavorite ? <IoMdHeart className={iconStyles} /> : <IoMdHeartEmpty className={iconStyles} /> }
    </div>
  )
}

FavoriteButton.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    id: PropTypes.string.isRequired,
    status: PropTypes.string,
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}