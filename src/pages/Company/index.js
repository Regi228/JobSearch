import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import Header from './Header';
import { getCompanyById } from '../../services/API';
import { buildCandidateAddress } from '../../utils/formatFunctions';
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
  if ( companyData.businessSectorList && companyData.businessSectorList.length > 0 ) {
    companyData.businessSectorList = companyData.businessSectorList.replace(',', ', '); // Add space after commas
  }
  companyData.address = buildCandidateAddress(companyData);
  companyData.employeeString = companyData.numEmployees ? `${companyData.numEmployees} Employees` : 'N/A';
  companyData.fundingString = companyData.funding === 'not applicable' ? 'Funding N/A' : companyData.funding;
  companyData.description = companyData.getro_description ? companyData.getro_description : companyData.bh_description;

  if (loading) { return <LoadingSpinner /> }

  return (
    <div className='bg-white max-w-400 p-16 border-2 border-midGrey border-solid rounded-3xl mr-20 test'>
      {/* Header */}
      <Header
        companyData={companyData}
        handleCompanyUpdate={setCompanyData}
      />
      <hr className={stylesObject.hrStyles + 'mt-12'} />
      {/* Summary */}
      <h4 className={stylesObject.sectionHeaderStyles}>Summary</h4>
      <p className='text-xl mb-10'>{companyData.description}</p>
      <hr className={stylesObject.hrStyles} />
      {/* Business Sectors */}
      <h4 className={stylesObject.sectionHeaderStyles}>Business Sectors</h4>
      <p className='text-xl mb-10'>{companyData.businessSectorList}</p>
      <hr className={stylesObject.hrStyles} />
      {/* Funding */}
      <h4 className={stylesObject.sectionHeaderStyles}>Funding</h4>
      <p className='text-xl mb-10'>{companyData.fundingString}</p>
      {/* Active Careers */}
      {/* TODO: Active Careers */}
    </div>
  )
}
