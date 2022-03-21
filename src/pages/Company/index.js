import { useState, useEffect, useContext } from 'react';
import { useParams,Link } from 'react-router-dom';
import { CompanyContext } from '../../services/CompanyContext'
import { FiEdit } from 'react-icons/fi';
import { MdLocationOn } from 'react-icons/md';

const mockExtendedCompanyData = {};

function renderEditIcon(id) {
  return (
    <Link to={`/careers/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  )
}

export default function Company() {
  const { id } = useParams();
  const { companies } = useContext(CompanyContext);
  const [companyData, setCompanyData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const candidate = companies.find(company => company.id === id); // TODO: API: Remove mock data
    setCompanyData({ ...candidate, ...mockExtendedCompanyData });
    setLoading(false);
  }, []);

  const locationString = `${companyData.address_city}, ${companyData.address_state}`;

  const headerRowStyles = 'flex mb-10 ';
  const headerIconStyles = 'h-12 w-12 mr-3 fill-lightGray';
  const headerRowTextStyles = 'text-xl font-bold text-black70%';
  
  if (loading) { return <div>Loading...</div> } // TODO: Loading spinner
  return (
    <>
      {/* Header */}
      <div className='flex items-start'>
        <img
          className='w-90 object-contain mr-20'
          src={companyData.logo} 
          alt='Company logo' />
        <div className='grow'>
          <div className='flex items-center mb-8'>
            <h2 className='grow text-h2 font-bold'>{companyData.company}</h2>
            { renderEditIcon(id) }
          </div>
          <div className={headerRowStyles}>
            <MdLocationOn
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{locationString}</p>
          </div>
        </div>
      </div>
    </>
  )
}