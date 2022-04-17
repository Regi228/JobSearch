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

const iconStyles = 'w-12 h-12 mr-5 ';
const subtextStyles = 'text-black70% text-xl ';

function HeaderContent({ candidateData, setEditMode }) {
  const formattedData = formatCandidateData(candidateData);
  return (
    <>
      <img
        className='w-100 h-100 mr-12'
        src={formattedData.avatar_url}
        alt='Candidate Avatar' />
      <div className='grow font-bold'>
        <div className='flex items-center justify-between'>
          <h2 className='text-h2'>{formattedData.firstname} {formattedData.lastname}</h2>
          <div className='flex'>
            { renderBullHornIcon() }
            { renderEditIcon(formattedData, setEditMode) }
          </div>
        </div>
        <p className={subtextStyles + 'mb-10'}>{ formattedData.occupationString }</p>
        <div className='flex items-center mb-10'>
          <MdLocationOn
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{ formattedData.address }</p>
        </div>
        <div className='flex items-center mb-10'>
          <div className='flex items-center mr-20'>
            <FaPhoneAlt
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{formattedData.phone}</p>
          </div>
          <div className='flex items-center'>
            <FaUniversity
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{formattedData.school}</p>
          </div>
        </div>
        <div className='flex items-center mb-28'>
          <IoIosMail
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{formattedData.email}</p>
        </div>
      </div>
    </>
  )
}

HeaderContent.propTypes = {
  candidateData: PropTypes.shape({
    avatar_url: PropTypes.string,
    firstname: PropTypes.string,
    lastname: PropTypes.string,
    occupation: PropTypes.string,
    companyName: PropTypes.string,
    address_address1: PropTypes.string,
    address_address2: PropTypes.string,
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    address_zip: PropTypes.string,
    phone: PropTypes.string,
    school: PropTypes.string,
    email: PropTypes.string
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

function formatCandidateData(candidateData) {
  const formattedData = {...candidateData};
  formattedData.address = buildAddress(candidateData);
  formattedData.avatar_url = candidateData.avatar_url || `https://ui-avatars.com/api/?name=${candidateData.firstname}+${candidateData.lastname}&background=0D8ABC&color=fff&size=256`
  if ( !candidateData.occupation && !candidateData.companyName ) {
    formattedData.occupationString = 'No Occupation Provided';
  } else {
    const occupation = candidateData.occupation || 'N/A';
    const companyName = candidateData.companyName || 'N/A';
    formattedData.occupationString = `${occupation} at ${companyName}`;
  }
  console.log(candidateData.phone);
  formattedData.phone = formatPhoneNumber(candidateData.phone);
  return formattedData;
}

function formatPhoneNumber(phoneNumberString) {
  if ( phoneNumberString.includes('-') ) { // Reset dashes. Will re-add dashes in correct format
    phoneNumberString = phoneNumberString.replace(/-/g, '');
  }
  if (phoneNumberString.length === 10) {
    const areaCode = phoneNumberString.slice(0, 3);
    const firstThree = phoneNumberString.slice(3, 6);
    const lastFour = phoneNumberString.slice(6, 10);
    return `(${areaCode}) ${firstThree}-${lastFour}`;
  }
  if ( phoneNumberString[0] === '+' ) {
    const internationalCode = phoneNumberString.slice(0, 2);
    const areaCode = phoneNumberString.slice(2, 5);
    const firstThree = phoneNumberString.slice(5, 8);
    const lastFour = phoneNumberString.slice(8, 12);
    return `${internationalCode} (${areaCode}) ${firstThree}-${lastFour}`;
  }
  return phoneNumberString;
}


function buildAddress(candidateData) {
  const { address_address1, address_address2, address_city, address_state, address_zip } = candidateData;
  const addressArr = [address_address1, address_address2, address_city, address_state, address_zip];
  let address = '';
  addressArr.forEach(line => {
    if (line) {
      address += `${line}, `;
    }
  });
  if ( address === '' ) {
    return 'No Address Provided';
  }
  return address.slice(0, -2);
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