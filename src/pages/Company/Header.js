import { useState } from 'react';
import PropTypes from 'prop-types';

import EditHeaderForm from './EditHeaderForm';
import AuthService from '../../services/auth';
const iconStyles = 'w-12 h-12 mr-5 ';
import FeaturedTag from '../../components/FeaturedTag';

// Icons
import PlacePin from '../../assets/icons/placepin.svg';
import LinkedIn from '../../assets/icons/linkedin-circle.svg';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdLocationOn } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import { FiEdit } from 'react-icons/fi';
import { BsBuilding } from 'react-icons/bs';

function HeaderContent({ companyData, setEditMode }) {
  const headerRowStyles = 'flex mb-8 flex-row justify-between flex-wrap';
  const headerGroupStyles = 'flex items-center basis-1/2 my-4 lg:basis-1/3';
  const headerIconStyles = 'h-12 w-12 mr-3 fill-midGrey';
  const headerRowTextStyles = 'text-md text-textBlack';

  return (
    <>
      { renderCompanyLogo(companyData.logo, companyData.name) }
      <div className='grow p-6'>
        <div className='flex flex-wrap items-center mb-4'>
          <span className='p-8 border border-slate-70/50 mr-8'>
            <BsBuilding className='w-16 h-16 fill-royalBlue basis-1/3'/>
          </span>
          <h4 className='text-h4 font-spaceGrotesk font-semibold basis-2/3'>{companyData.name}</h4>
          <FeaturedTag />
          { renderEditIcon(companyData, setEditMode) }
        </div>
        <div>
          <h3 className='text-lg font-spaceGrotestk font-semibold text-royalBlue mb-8'>Marketing</h3>
        </div>
        <div className={headerRowStyles}>
          <div className={headerGroupStyles}>
            <img
              src={PlacePin}
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>Tulsa, OK</p>
          </div>
          <div className={headerGroupStyles}>
            <CareerIcon
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>Open Careers</p>
          </div>
          <div className={headerGroupStyles}>
            <FaUsers
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>Employees</p>
          </div>
          <div className={headerGroupStyles}>
            <img
              src={LinkedIn}
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>LinkedIn</p>
          </div>
          <div className={headerGroupStyles}>
            <MdLocationOn
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>Company Website</p>
          </div>
          <div className={headerGroupStyles}>
            <MdLocationOn
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>Industry</p>
          </div>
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
  const logoStyles = 'w-80 h-60 mr-10 my-auto object-contain';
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
