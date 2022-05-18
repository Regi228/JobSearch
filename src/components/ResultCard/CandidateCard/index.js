import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import locationIcon from '../../../assets/icons/placepin.svg';
import { buildCandidateAddress, formatAvatarUrl, formatYearsExperience } from '../../../utils/formatFunctions';

export default function CandidateCard({ data }) {
  console.log(data);
 
  const avatarUrl = formatAvatarUrl(data.avatar, data.firstname, data.lastname);
  const nameString = data.firstname + ' ' + data.lastname;
  const experienceString = formatYearsExperience(data.experienceYears, data.experience);
  const addressString = buildCandidateAddress(data);
  const expertiseString = data.expertise ? data.expertise : 'No expertise listed';
  const occupationString = data.occupation ? data.occupation : 'No occupation listed';

  return (
    <div 
      className='relative w-full bg-white'
      key={data.id}
    >
      <Link 
        to={`${ROUTES.candidates}/${data.id}`}
        className='h-112 w-full flex mb-10 px-16 pt-16 cursor-pointer border border-gray border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
        tabIndex='0'
      >
        {/* Card Image */}
        <div className='h-48 w-48 mr-10 flex justify-center items-center'>
          <img src={avatarUrl} />
        </div>
        <div className='w-1/2'>
          {/* Name */}
          <h6 className='text-h6 font-spaceGrotesk font-semibold text-textBlack leading-none'>{nameString}</h6>
          {/* First row icons */}
          <div className='w-full flex items-center mt-5'>
            {/* Location */}
            <div className='w-1/2 flex items-center'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Years Experience */}
            <div className='w-1/2 flex items-center'>
              <p className='text-textBlack'>{experienceString}</p>
            </div>
          </div>
          {/* Expertise */}
          <p className='text-textBlack mt-5'>{expertiseString}</p>
          {/* Occupation */}
          <p className='text-textBlack mt-2'>{occupationString}</p>
          {/* Skill List */}
          <div className='w-full h-34 bg-softWhite'>

          </div>
        </div>
      </Link>
      <FavoriteButton
        type={'company'}
        data={data} />
    </div>
  )
}

CandidateCard.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    avatar: PropTypes.string,
    firstname: PropTypes.string,
    lastname: PropTypes.string,
    experienceYears: PropTypes.string,
    experience: PropTypes.string,
    expertise: PropTypes.string,
    occupation: PropTypes.string,
  }).isRequired,
  index: PropTypes.number,
}