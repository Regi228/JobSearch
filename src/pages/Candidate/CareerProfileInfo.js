import { useState } from 'react';
import PropTypes from 'prop-types';
import { MdLocationOn } from 'react-icons/md';
import { FaPhoneAlt } from 'react-icons/fa';
import { FaUniversity } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';
import bullhornIcon from '../../assets/images/bullhorn.webp';
import EditCareerProfileInfoForm from './EditCareerProfileInfoForm';
import AuthService from '../../services/auth';
import { appendPathToBaseUrl } from '../../services/API';
const iconStyles = 'w-12 h-12 mr-5 ';
const subtextStyles = 'text-black70% text-xl ';

export default function CareerProfileInfo({ candidateData, handleCandidateUpdate }) {
  const [editMode, setEditMode] = useState(false);
  return (
    <>
      <section className='flex w-full mb-10'>
        { renderCareerProfileInfoContent(candidateData, handleCandidateUpdate, editMode, setEditMode) }
      </section>
    </>
  )
}

CareerProfileInfo.propTypes = {
  candidateData: PropTypes.object.isRequired,
  handleCandidateUpdate: PropTypes.func.isRequired
}

function CareerProfileInfoContent({ candidateData, setEditMode }) {
  const avatarUrl = appendPathToBaseUrl(candidateData.avatar);
  return (
    <>
      <img
        className='w-90 h-90 mr-12'
        src={avatarUrl}
        alt='Candidate Avatar'
        title={`${candidateData.firstname} ${candidateData.lastname}`}  
      />
      <div className='grow font-bold'>
        <div className='flex items-center justify-between'>
          <h2 className='text-h2 text-black70%'>{candidateData.firstname} {candidateData.lastname}</h2>
          <div className='flex'>
            { renderBullHornIcon(candidateData.role) }
            { renderEditIcon(candidateData, setEditMode) }
          </div>
        </div>
        <p className={subtextStyles + 'mb-10'}>{ candidateData.occupationString || 'N/A' }</p>
        <div className='flex items-center mb-10'>
          <MdLocationOn
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{ candidateData.address || 'N/A' }</p>
        </div>
        <div className='flex items-center mb-10'>
          <div className='flex items-center mr-20'>
            <FaPhoneAlt
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{ candidateData.phone || 'N/A' }</p>
          </div>
          <div className='flex items-center'>
            <FaUniversity
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{ candidateData.school || 'None Listed' }</p>
          </div>
        </div>
        <div className='flex items-center mb-28'>
          <IoIosMail
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{ candidateData.email || 'N/A' }</p>
        </div>
      </div>
    </>
  )
}

CareerProfileInfoContent.propTypes = {
  candidateData: PropTypes.shape({
    avatar: PropTypes.string,
    firstname: PropTypes.string,
    lastname: PropTypes.string,
    occupationString: PropTypes.string,
    companyName: PropTypes.string,
    address: PropTypes.string,
    phone: PropTypes.string,
    school: PropTypes.string,
    email: PropTypes.string,
    role: PropTypes.string
  }),
  setEditMode: PropTypes.func.isRequired
}
function renderCareerProfileInfoContent(candidateData, handleCandidateUpdate, editMode, setEditMode) {
  if ( candidateData.experience && !isNaN(candidateData.experience) ) {
    candidateData.experience = candidateData.experience.toString();
  }
  return <EditCareerProfileInfoForm
    candidateData={candidateData}
    handleCandidateUpdate={handleCandidateUpdate}
    setEditMode={setEditMode}
    iconStyles={iconStyles}
    editMode={editMode}
  />
}

function renderBullHornIcon() {
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isCoordinator ) {
    return null;
  }
  return (
    <img
      src={ bullhornIcon }
      className='h-20 w-30'
      alt="bullhorn"
    />
  );
}

function renderEditIcon(candidateData, setEditMode) {
  const handleClick = () => {
    setEditMode(true);
  }
  const isProfileOwner = candidateData.id === AuthService.getProfile().user_id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return <FiEdit
    className='h-20 w-20 ml-4 stroke-royalBlue cursor-pointer'
    onClick={handleClick} />
}
