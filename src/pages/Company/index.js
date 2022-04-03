import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import BullhornCompany from './BullhornCompany';
import GetroCompany from './GetroCompany';
import { fetchCompanyById } from '../../services/API';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function Company() {
  const { id } = useParams();
  const [companyData, setCompanyData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    const companyFromApi = await fetchCompanyById(id);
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

  const companySource = id.slice(0, 3) === 'bl-' ? 'bullhorn' : 'getro';
  if ( companySource === 'bullhorn' ) {
    return <BullhornCompany 
      companyData={companyData} 
      stylesObject={stylesObject} />
  } else {
    return <GetroCompany 
      companyData={companyData} 
      stylesObject={stylesObject} />
  }
}