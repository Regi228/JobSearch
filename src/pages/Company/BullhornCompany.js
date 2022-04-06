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

export default function BullhornCompany({ companyData, stylesObject }) {
  // Format data
  companyData.name = urlDecode(companyData.name);
  if ( companyData.name.includes('(mc)') ) { // Remove (mc) from companyData.name if exists
    companyData.name = companyData.name.replace(' (mc)', '');
  }
  if ( companyData.businessSectorList ) {
    companyData.businessSectorList = companyData.businessSectorList.replace(',', ', '); // Add space after commas
  }
  const fundingString = companyData.funding === 'not applicable' ? 'Funding N/A' : companyData.funding;
  
  return (
    <>
      {/* Header */}
      <div className='flex items-start'>
        <BsBuilding className='w-90 h-50 mr-20' />
        <div className='grow'>
          <div className='flex items-center mb-8'>
            <h2 className='grow text-h2 font-bold'>{companyData.name}</h2>
            { renderEditIcon(companyData.id) }
          </div>
          <div className={stylesObject.headerRowStyles}>
            <MdLocationOn
              className={stylesObject.headerIconStyles}
            />
            <p className={stylesObject.headerRowTextStyles}>{companyData.address_address1}</p>
          </div>
        </div>
      </div>
      <hr className={stylesObject.hrStyles} />
      {/* Summary */}
      <h4 className={stylesObject.sectionHeaderStyles}>Summary</h4>
      <p className='text-xl mb-10'>{companyData.companyDescription}</p>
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
    </>
  )
}

BullhornCompany.propTypes = {
  companyData: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    companyDescription: PropTypes.string.isRequired,
    businessSectorList: PropTypes.string.isRequired,
    funding: PropTypes.string.isRequired,
    address_address1: PropTypes.string.isRequired,
  }).isRequired,
  stylesObject: PropTypes.shape({
    headerRowStyles: PropTypes.string.isRequired,
    headerIconStyles: PropTypes.string.isRequired,
    headerRowTextStyles: PropTypes.string.isRequired,
    sectionHeaderStyles: PropTypes.string.isRequired,
    hrStyles: PropTypes.string.isRequired,
  }).isRequired
}