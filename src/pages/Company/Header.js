import { useState } from 'react';
import PropTypes from 'prop-types';

import EditHeaderForm from './EditHeaderForm';
import AuthService from '../../services/auth';
const iconStyles = 'w-12 h-12 mr-5 ';
import FeaturedTag from '../../components/FeaturedTag';
import useWindowDimensions from '../../hooks/windowDimensions';

// Icons
import PlacePin from '../../assets/icons/placepin.svg';
import LinkedIn from '../../assets/icons/linkedin-circle.svg';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdLocationOn } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import { FiEdit } from 'react-icons/fi';
import { BsBuilding } from 'react-icons/bs';

function HeaderContent({ companyData, setEditMode }) {
  const { width } = useWindowDimensions();
  const headerRowStyles = 'flex mb-8 flex-row justify-between flex-wrap';
  const headerIconStyles = 'h-12 w-12 mr-3 fill-midGrey';
  const headerRowTextStyles = 'text-sm text-textBlack';
  const headerGroupStyles = 'flex items-center basis-1/2 my-4';
  const headerGroupStylesDesktop = 'flex items-center basis-1/3 my-4';
  const headerTitle = 'text-h4 font-spaceGrotesk font-semibold basis-2/3';
  const headerTitleDesktop = 'text-h4 font-spaceGrotesk font-semibold basis-2/3 flex items-center'

  // console.log(companyData);
  return (
    <>
      { renderDesktopLogo(companyData.logo, companyData.name ) }
      <div className='grow p-6'>
        <div className='flex flex-wrap items-center mb-4'>
          { renderCompanyLogo(companyData.logo, companyData.name) }
          <FillerIcon />
          <h4 className={ ( width >= 1280 ) ? headerTitleDesktop : headerTitle }>
            {companyData.name}
            <FeaturedTag
              hide={ (width <= 1280 ) ? true : false }
              addClass='ml-8'
            />
          </h4>
          <FeaturedTag
            hide={ (width >= 1280 ) ? true : false }
            addClass='mt-8'
          />
          { renderEditIcon(companyData, setEditMode) }
        </div>
        <div>
          <h5 className='text-lg font-spaceGrotestk font-semibold text-royalBlue mb-8'>Marketing</h5>
        </div>
        <div className={headerRowStyles}>
          <div className={ (width >= 1280) ? headerGroupStylesDesktop : headerGroupStyles }>
            <img
              src={PlacePin}
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{ renderAddress(companyData.city, companyData.state) }</p>
          </div>
          <div className={ (width >= 1280) ? headerGroupStylesDesktop : headerGroupStyles }>
            <CareerIcon
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>XX Open Careers</p>
          </div>
          <div className={ (width >= 1280) ? headerGroupStylesDesktop : headerGroupStyles }>
            <FaUsers
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{companyData.numEmployees} Employees</p>
          </div>
          <div className={ (width >= 1280) ? headerGroupStylesDesktop : headerGroupStyles }>
            <img
              src={LinkedIn}
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>LinkedIn</p>
          </div>
          <div className={ (width >= 1280) ? headerGroupStylesDesktop : headerGroupStyles }>
            <MdLocationOn
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>Company Website</p>
          </div>
          <div className={ (width >= 1280) ? headerGroupStylesDesktop : headerGroupStyles }>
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
    city: PropTypes.string,
    state: PropTypes.string,
    numEmployees: PropTypes.number,
  }),
  setEditMode: PropTypes.func.isRequired
}

export default function Header({ companyData, handleCompanyUpdate }) {
  const [editMode, setEditMode] = useState(false);
  return (
    <>
      <section className='flex w-full mb-10 px-4'>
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
  const { width } = useWindowDimensions();
  const logoStyles = 'my-auto object-contain';
  if( width >= 1280 ) {
    return null;
  }
  if (!logoUrl) {
    return (
      <div className='p-8 border border-slate-70/50 mr-8'>
        <BsBuilding className={logoStyles} />
      </div>
    )
  }
  return (
    <div className='p-8 border border-slate-70/50 mr-8'>
      <img
        className={logoStyles}
        src={logoUrl}
        alt={`${name} logo`}
      />
    </div>
  )
}

function renderDesktopLogo(logoUrl, name) {
  const { width } = useWindowDimensions();
  const logoStyles = 'object-contain w-full h-full';
  if( width < 1280 ) {
    return null;
  }
  if (!logoUrl) {
    return (
      <div className='p-8 border border-slate-70/50 mr-8 w-52 h-52'>
        <BsBuilding className={logoStyles} />
      </div>
    )
  }
  return (
    <div className='p-8 border border-slate-70/50 mr-8 w-52 h-52'>
      <img
        className={logoStyles}
        src={logoUrl}
        alt={`${name} logo`}
      />
    </div>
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

function FillerIcon () {
  const { width } = useWindowDimensions();

  if( width >= 1280 ) {
    return (
      <div>
        <BsBuilding className='w-16 h-16 fill-royalBlue basis-1/3 mr-8'/>
      </div>
    )
  } else {
    return null;
  }
}

function renderAddress( city, state ) {
  if( !city && !state ) {
    return (
      <p>Tulsa, OK</p>
    )
  } else {
    return (
      <p>{city}, {state}</p>
    )
  }
}
