import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import locationIcon from '../../../assets/icons/placepin.svg';
import { buildCandidateAddress, formatAvatarUrl, formatYearsExperience } from '../../../utils/formatFunctions';

export default function CandidateCard({ data }) {
  console.log(data)
  const avatarUrl = formatAvatarUrl(data.avatar, data.firstName, data.lastName);
  const nameString = data.firstName + ' ' + data.lastName;
  const experienceString = formatYearsExperience(data.experienceYears, data.experience);
  const addressString = buildCandidateAddress(data);
  const expertiseString = data.expertise ? data.expertise : 'No expertise listed';
  const occupationString = data.occupation ? data.occupation : 'No occupation listed';

  return (
    <div 
      className='relative w-full'
      key={data.id}
    >
      <Link 
        to={`${ROUTES.candidates}/${data.id}`}
        className='h-116 w-full flex mb-10 pl-16 pr-6 pt-16 cursor-pointer bg-white border border-midGrey border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
        tabIndex='0'
      >
        {/* Card Image */}
        <div className='h-48 w-48 mr-10 flex justify-center items-center'>
          <img src={avatarUrl} />
        </div>
        {/* Middle Column */}
        <div className='w-1/2 mr-10'>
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
          <div className='w-full h-34 mt-4 px-4 py-3 bg-softWhite rounded-md overflow-hidden'>
            { renderSkills(data.skills) }
          </div>
        </div>
        {/* Right Column */}
        <div className='w-1/4 flex-col'>
          {/* Workspace */}
          <InfoLabel
            label='Workspace'
            value={data.workspace}
          />
          {/* US Authorized */}
          <InfoLabel
            label='US Auth'
            value={data.workAuthorized}
          />
          {/* Relocation */}
          <InfoLabel
            label='Relocation'
            value={data.willRelocate}
          />
        </div>
      </Link>
      <FavoriteButton
        type={'candidate'}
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
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    experienceYears: PropTypes.string,
    experience: PropTypes.string,
    expertise: PropTypes.string,
    occupation: PropTypes.string,
    skills: PropTypes.string,
    workspace: PropTypes.string,
    workAuthorized: PropTypes.string,
    willRelocate: PropTypes.string,
  }).isRequired,
  index: PropTypes.number,
}

function renderSkills(skillsString) {
  if ( !skillsString ) {
    return <SkillTag skill='No skills chosen' />
  }
  const skills = skillsString.split(',');
  return skills.map((skill, index) => {
    return <SkillTag 
      skill={skill} 
      key={index} 
    />
  })
}

function SkillTag({ skill }) {
  return (
    <span className='h-11 py-3 px-4 mb-3 inline-flex items-center justify-center bg-royalBlue text-white text-sm rounded-lg'>
      {skill}
    </span>
  )
}

SkillTag.propTypes = {
  skill: PropTypes.string.isRequired,
}

function InfoLabel({ label, value }) {
  return (
    <div className='flex items-center bg-softWhite h-15 mb-3'>
      { renderIcon(label, value) }
      { renderText(label, value) }
    </div>
  )
}

InfoLabel.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
}


import { MdCommute, MdCardTravel } from 'react-icons/md';
import { FaTruckMoving } from 'react-icons/fa';

function renderIcon(label, value) {
  let styles = 'h-8 w-8 mx-5 ';
  if ( !value || (label !== 'Workspace' && value === 'false') ) {
    styles += 'fill-midGrey';
  } else {
    styles += 'fill-success';
  }
  switch (label) {
    case 'Workspace':
      return <MdCommute className={styles} />
    case 'US Auth':
      return <MdCardTravel className={styles} />
    case 'Relocation':
      return <FaTruckMoving className={styles} />
    default:
      return null;
  }
}

function renderText(label, value) {
  if ( label === 'Workspace' ) {
    //! Refactor after user schema is finalized
    if ( value === 'true' ) {
      value = 'On Site';
    } else if ( value === 'false' ) {
      value = 'Remote';
    }
    return <p className='text-textBlack'>{value}</p>
  }
  // Yes or No
  let boolText = '';
  if ( value && value !== 'false' ) {
    boolText = 'Yes, ';
  } else {
    boolText = 'No, ';
  }

  const stringToRender = boolText + label;
  return (
    <p className='text-textBlack'>
      {stringToRender}
    </p>
  )
}