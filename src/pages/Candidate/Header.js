import { useState } from 'react';
import PropTypes from 'prop-types';
import { MdLocationOn } from 'react-icons/md';
import { FaPhoneAlt } from 'react-icons/fa';
import { FaUniversity } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';
import bullhornIcon from '../../assets/images/bullhorn.webp';
import EditHeaderForm from './EditHeaderForm';
import AuthService from '../../services/auth';

function buildAddress(candidateData) {
  const { address_address1, address_address2, address_city, address_state, address_zip } = candidateData;
  const addressArr = [address_address1, address_address2, address_city, address_state, address_zip];
  let address = '';
  addressArr.forEach(line => {
    if (line) {
      address += `${line}, `;
    }
  });
  return address.slice(0, -2);
}

const iconStyles = 'w-12 h-12 mr-5 ';
const subtextStyles = 'text-black70% text-xl ';

function HeaderContent({ candidateData, setEditMode }) {
  return (
    <>
      <img
        className='w-100 h-100 mr-12'
        src={candidateData.avatar_url}
        alt='Candidate Avatar' />
      <div className='grow font-bold'>
        <div className='flex items-center justify-between'>
          <h2 className='text-h2'>{candidateData.firstName} {candidateData.lastName}</h2>
          <div className='flex'>
            { renderBullHornIcon() }
            { renderEditIcon(candidateData, setEditMode) }
          </div>
        </div>
        <p className={subtextStyles + 'mb-10'}>{candidateData.occupation} @ {candidateData.companyName}</p>
        <div className='flex items-center mb-10'>
          <MdLocationOn
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{ buildAddress(candidateData) }</p>
        </div>
        <div className='flex items-center mb-10'>
          <div className='flex items-center mr-20'>
            <FaPhoneAlt
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{candidateData.phone}</p>
          </div>
          <div className='flex items-center'>
            <FaUniversity
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{candidateData.school}</p>
          </div>
        </div>
        <div className='flex items-center mb-28'>
          <IoIosMail
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{candidateData.email}</p>
        </div>
      </div>
    </>
  )
}

HeaderContent.propTypes = {
  candidateData: PropTypes.shape({
    avatar_url: PropTypes.string.isRequired,
    firstName: PropTypes.string.isRequired,
    lastName: PropTypes.string.isRequired,
    occupation: PropTypes.string.isRequired,
    companyName: PropTypes.string.isRequired,
    address_address1: PropTypes.string.isRequired,
    address_address2: PropTypes.string,
    address_city: PropTypes.string.isRequired,
    address_state: PropTypes.string.isRequired,
    address_zip: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    school: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired
  }),
  setEditMode: PropTypes.func.isRequired
}

export default function Header({ candidateData, handleCandidateUpdate }) {
  const [editMode, setEditMode] = useState(false);
  return (
    <>
      <section className='flex w-full mb-10'>
        { renderHeaderContent(candidateData, handleCandidateUpdate, editMode, setEditMode) }
      </section>
    </>
  )
}

Header.propTypes = {
  candidateData: PropTypes.object.isRequired,
  handleCandidateUpdate: PropTypes.func.isRequired
}

function renderHeaderContent(candidateData, handleCandidateUpdate, editMode, setEditMode) {
  if (editMode) {
    return <EditHeaderForm 
      candidateData={candidateData}
      handleCandidateUpdate={handleCandidateUpdate} 
      setEditMode={setEditMode}
      iconStyles={iconStyles} />
  }
  return <HeaderContent 
    candidateData={candidateData}
    setEditMode={setEditMode} />
}

function renderBullHornIcon() {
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
  const isProfileOwner = candidateData.id === AuthService.getProfile().id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return <FiEdit 
    className='h-20 w-20 ml-4 stroke-blue cursor-pointer'
    onClick={handleClick} />
}