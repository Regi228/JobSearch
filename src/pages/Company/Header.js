import { useState } from 'react';
import PropTypes from 'prop-types';
import { MdLocationOn } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import { FiEdit } from 'react-icons/fi';
import { BsBuilding } from 'react-icons/bs';
import EditHeaderForm from './EditHeaderForm';
import AuthService from '../../services/auth';
const iconStyles = 'w-12 h-12 mr-5 ';

function HeaderContent({ companyData, setEditMode }) {
  const headerRowStyles = 'flex mb-4 ';
  const headerIconStyles = 'h-12 w-12 mr-3 fill-midGrey';
  const headerRowTextStyles = 'text-xl text-textBlack';

  return (
    <>
      { renderCompanyLogo(companyData.logo, companyData.name) }
      <div className='grow'>
        <div className='flex items-center mb-4'>
          <h4 className='text-h4 font-spaceGrotesk font-semibold'>{companyData.name}</h4>
          { renderEditIcon(companyData, setEditMode) }
        </div>
        <div className={headerRowStyles}>
          <FaUsers
            className={headerIconStyles}
          />
          <p className={headerRowTextStyles}>{companyData.employeeString}</p>
        </div>
        <div className={headerRowStyles}>
          <MdLocationOn
            className={headerIconStyles}
          />
          <p className={headerRowTextStyles}>{companyData.address}</p>
        </div>
      </div>
    </>
  )
}

HeaderContent.propTypes = {
  companyData: PropTypes.shape({
    bh_id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    logo: PropTypes.string,
    address: PropTypes.string,
    employeeString: PropTypes.string,
  }),
  setEditMode: PropTypes.func.isRequired
}

export default function Header({ companyData, handleCompanyUpdate }) {
  const [editMode, setEditMode] = useState(false);
  return (
    <>
      <section className='flex w-full mb-10'>
        { renderHeaderContent(companyData, handleCompanyUpdate, editMode, setEditMode) }
      </section>
    </>
  )
}

Header.propTypes = {
  companyData: PropTypes.object.isRequired,
  handleCompanyUpdate: PropTypes.func.isRequired
}

function renderHeaderContent(companyData, handleCompanyUpdate, editMode, setEditMode) {
  if (editMode) {
    return <EditHeaderForm 
      companyData={companyData}
      handleCompanyUpdate={handleCompanyUpdate} 
      setEditMode={setEditMode}
      iconStyles={iconStyles} />
  }
  return <HeaderContent 
    companyData={companyData}
    setEditMode={setEditMode} />
}

function renderCompanyLogo(logoUrl, name) {
  const logoStyles = 'w-80 h-60 mr-10 my-auto object-contain ';
  if (!logoUrl) {
    return (
      <BsBuilding className={logoStyles} />
    )
  }
  return (
    <img 
      className={logoStyles}
      src={logoUrl}
      alt={`${name} logo`}
    />
  )
}

function renderEditIcon(companyData, setEditMode) {
  if ( !AuthService.loggedIn() ) {
    return null;
  }
  const handleClick = () => {
    setEditMode(true);
  }
  const isProfileOwner = companyData.bh_id === AuthService.getProfile().id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return <FiEdit 
    className='h-20 w-20 ml-4 stroke-royalBlue cursor-pointer'
    onClick={handleClick} />
}