import { Link } from 'react-router-dom';
import { FiEdit } from 'react-icons/fi';
import { MdLocationOn } from 'react-icons/md';
import { BsBuilding } from 'react-icons/bs';
import {
  FaFacebookSquare,
  FaInstagram,
  FaLinkedin,
  FaAngellist,
  FaTwitter,
  FaGlobe,
} from 'react-icons/fa';
import urlDecode from '../../utils/urlDecode';
import PropTypes from 'prop-types';

function renderEditIcon(id) {
  return (
    <Link to={`/companies/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  )
}

export default function GetroCompany({ companyData, stylesObject }) {
  console.log(companyData);
  const decodedName = urlDecode(companyData.name);
  const decodedDescription = urlDecode(companyData.description);
  const decodedLocation = urlDecode(companyData.locations);
  return (
    <>
      {/* Header */}
      <div className='flex items-start'>
        <BsBuilding className='w-90 h-50 mr-20' />
        <div className='grow'>
          <div className='flex items-center mb-8'>
            <h2 className='grow text-h2 font-bold'>{decodedName}</h2>
            { renderEditIcon(companyData.id) }
          </div>
          <div className={stylesObject.headerRowStyles}>
            <MdLocationOn
              className={stylesObject.headerIconStyles}
            />
            <p className={stylesObject.headerRowTextStyles}>{decodedLocation}</p>
          </div>
        </div>
      </div>
      <hr className={stylesObject.hrStyles} />
      {/* Summary */}
      <h4 className={stylesObject.sectionHeaderStyles}>Summary</h4>
      <p className='text-xl mb-10'>{decodedDescription}</p>
      <hr className={stylesObject.hrStyles} />
      {/* Social Media Links */}
      <h4 className={stylesObject.sectionHeaderStyles}>Company Links</h4>
      <div className='flex'>
        { renderSocialMediaLinks(companyData) }
      </div>
      <hr className={stylesObject.hrStyles} />
      {/* Active Careers */}
      {/* TODO: Active Careers */}
    </>
  )
}

GetroCompany.propTypes = {
  companyData: PropTypes.object.isRequired,
  stylesObject: PropTypes.shape({
    headerRowStyles: PropTypes.string.isRequired,
    headerIconStyles: PropTypes.string.isRequired,
    headerRowTextStyles: PropTypes.string.isRequired,
    sectionHeaderStyles: PropTypes.string.isRequired,
    hrStyles: PropTypes.string.isRequired,
  }).isRequired
}

function renderSocialMediaLinks(companyData) {
  const socialMediaObject = {
    company: {
      link:companyData.website_url || '',
      icon: FaGlobe
    },
    facebook: {
      link:companyData.facebook_url || '',
      icon: FaFacebookSquare
    },
    instagram: {
      link:companyData.instagram_url || '',
      icon: FaInstagram
    },
    linkedin: {
      link:companyData.linkedin_url || '',
      icon: FaLinkedin
    },
    angelList: {
      link:companyData.angelList_url || '',
      icon: FaAngellist
    },
    twitter: {
      link:companyData.twitter_url || '',
      icon: FaTwitter
    },
  }
  
  return Object.entries(socialMediaObject).map(([key, valueObject]) => {
    if (valueObject.link) {
      const Icon = valueObject.icon;
      return (
        <div 
          className='flex items-center mb-8 mr-5' 
          key={key}>
          <a 
            href={valueObject.link} 
            target='_blank' 
            rel='noopener noreferrer'
          >
            <Icon className='h-20 w-20 mr-4' />
          </a>
        </div>
      )
    }
  })
}