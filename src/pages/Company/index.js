import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import { FiEdit } from 'react-icons/fi';
import { MdLocationOn } from 'react-icons/md';
import { BsBuilding } from 'react-icons/bs';
import { FaUsers } from 'react-icons/fa';
import { getCompanyById } from '../../services/API';
import AuthService from '../../services/auth';
import { buildAddress } from '../../utils/formatFunctions';
import urlDecode from '../../utils/urlDecode';

export default function Company() {
  const { id } = useParams();
  const [companyData, setCompanyData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    const companyFromApi = await getCompanyById(id);
    setCompanyData(companyFromApi);
    setLoading(false);
  }, []);

  const stylesObject = {
    headerRowStyles: 'flex mb-4 ',
    headerIconStyles: 'h-12 w-12 mr-3',
    headerRowTextStyles: 'text-xl font-bold text-black70%',
    sectionHeaderStyles: 'font-bold text-h4 text-black70% mb-12 ',
    hrStyles: 'mb-16 '
  }

  // Format data
  companyData.name = urlDecode(companyData.name);
  if ( companyData.name.includes('(mc)') ) { // Remove (mc) from companyData.name if exists
    companyData.name = companyData.name.replace(' (mc)', '');
  }
  if ( companyData.businessSectorList ) {
    companyData.businessSectorList = companyData.businessSectorList.replace(',', ', '); // Add space after commas
  }
  const address = buildAddress(companyData);
  const employeeString = companyData.numEmployees ? `${companyData.numEmployees} Employees` : 'N/A';
  const fundingString = companyData.funding === 'not applicable' ? 'Funding N/A' : companyData.funding;
  const description = companyData.getro_description ? companyData.getro_description : companyData.bh_description;

  if (loading) { return <LoadingSpinner /> }

  return (
    <div className='px-20'>
      {/* Header */}
      <div className='flex items-start'>
        { renderCompanyLogo(companyData.logo, companyData.name) }
        <div className='grow'>
          <div className='flex items-center mb-4'>
            <h2 className='grow text-h2 font-bold'>{companyData.name}</h2>
            { renderEditIcon(companyData.id) }
          </div>
          <div className={stylesObject.headerRowStyles}>
            <FaUsers
              className={stylesObject.headerIconStyles}
            />
            <p className={stylesObject.headerRowTextStyles}>{employeeString}</p>
          </div>
          <div className={stylesObject.headerRowStyles}>
            <MdLocationOn
              className={stylesObject.headerIconStyles}
            />
            <p className={stylesObject.headerRowTextStyles}>{address}</p>
          </div>
        </div>
      </div>
      <hr className={stylesObject.hrStyles + 'mt-12'} />
      {/* Summary */}
      <h4 className={stylesObject.sectionHeaderStyles}>Summary</h4>
      <p className='text-xl mb-10'>{description}</p>
      <hr className={stylesObject.hrStyles} />
      {/* Business Sectors */}
      <h4 className={stylesObject.sectionHeaderStyles}>Business Sectors</h4>
      <p className='text-xl mb-10'>{companyData.businessSectorList}</p>
      <hr className={stylesObject.hrStyles} />
      {/* Funding */}
      <h4 className={stylesObject.sectionHeaderStyles}>Funding</h4>
      <p className='text-xl mb-10'>{fundingString}</p>
      {/* Active Careers */}
      {/* TODO: Active Careers */}
    </div>
  )
}

function renderEditIcon(id) {
  const role = AuthService.getUserRole();
  if (role !== 'coordinator') {
    return null;
  }
  return (
    <Link to={`/companies/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  )
}

function renderCompanyLogo(logoUrl, name) {
  const logoStyles = 'w-90 h-50 mr-20 my-auto ';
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