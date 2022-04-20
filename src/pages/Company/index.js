import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getCompanyById } from '../../services/API';
import LoadingSpinner from '../../components/LoadingSpinner';
import { buildAddress } from '../../utils/formatFunctions';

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
    headerRowStyles: 'flex mb-10 ',
    headerIconStyles: 'h-12 w-12 mr-3',
    headerRowTextStyles: 'text-xl font-bold text-black70%',
    sectionHeaderStyles: 'font-bold text-h4 text-black70% mb-12 ',
    hrStyles: 'mb-16 '
  }

  if (loading) { return <LoadingSpinner /> }

  console.log(companyData);
  return <BullhornCompany 
    companyData={companyData} 
    stylesObject={stylesObject} />
}

import { Link } from 'react-router-dom';
import { FiEdit } from 'react-icons/fi';
import { MdLocationOn } from 'react-icons/md';
import { BsBuilding } from 'react-icons/bs';
import PropTypes from 'prop-types';
import urlDecode from '../../utils/urlDecode';

function renderEditIcon(id) {
  return (
    <Link to={`/companies/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  )
}

function BullhornCompany({ companyData, stylesObject }) {
  // Format data
  companyData.name = urlDecode(companyData.name);
  if ( companyData.name.includes('(mc)') ) { // Remove (mc) from companyData.name if exists
    companyData.name = companyData.name.replace(' (mc)', '');
  }
  if ( companyData.businessSectorList ) {
    companyData.businessSectorList = companyData.businessSectorList.replace(',', ', '); // Add space after commas
  }
  const address = buildAddress(companyData);
  const fundingString = companyData.funding === 'not applicable' ? 'Funding N/A' : companyData.funding;
  const description = companyData.getro_description ? companyData.getro_description : companyData.bh_description;
  
  return (
    <div className='px-20'>
      {/* Header */}
      <div className='flex items-start'>
        { renderCompanyLogo(companyData.logo, companyData.name) }
        <div className='grow'>
          <div className='flex items-center mb-8'>
            <h2 className='grow text-h2 font-bold'>{companyData.name}</h2>
            { renderEditIcon(companyData.id) }
          </div>
          <div className={stylesObject.headerRowStyles}>
            <MdLocationOn
              className={stylesObject.headerIconStyles}
            />
            <p className={stylesObject.headerRowTextStyles}>{address}</p>
          </div>
        </div>
      </div>
      <hr className={stylesObject.hrStyles} />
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

BullhornCompany.propTypes = {
  companyData: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    logo: PropTypes.string,
    bh_description: PropTypes.string,
    getro_description: PropTypes.string,
    businessSectorList: PropTypes.string,
    funding: PropTypes.string,
    address_address1: PropTypes.string,
  }).isRequired,
  stylesObject: PropTypes.shape({
    headerRowStyles: PropTypes.string.isRequired,
    headerIconStyles: PropTypes.string.isRequired,
    headerRowTextStyles: PropTypes.string.isRequired,
    sectionHeaderStyles: PropTypes.string.isRequired,
    hrStyles: PropTypes.string.isRequired,
  }).isRequired
}

function renderCompanyLogo(logoUrl, name) {
  if (!logoUrl) {
    return (
      <BsBuilding className='h-20 w-20 stroke-blue' />
    )
  }
  return (
    <img 
      className='w-90 h-50 mr-20'
      src={logoUrl}
      alt={`${name} logo`}
    />
  )
}