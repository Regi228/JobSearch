import { useState, useEffect, useContext } from 'react';
import { useParams,Link } from 'react-router-dom';
import { CompanyContext } from '../../services/CompanyContext'
import { CareerContext } from '../../services/CareerContext';
import { FiEdit } from 'react-icons/fi';
import { MdLocationOn } from 'react-icons/md';
import ResultContainer from '../../components/ResultContainer';
import History from '../../components/History';
import AuthService from '../../services/auth';

const dateArr = [];
for (let i = 0; i < 3; i++) {
  const date = new Date();
  if (i === 1) { date.setHours(date.getHours() - 2); }
  else if (i === 2) { date.setDate(date.getDate() - 1); }
  else { date.setMonth(date.getMonth() - i); }
  dateArr.push(date);
}

const mockExtendedCompanyData = {
  history: [ // ! ASK: Not in schema
    {
      id: '1b5f24c6-4a99-409b-8f05-06353e5d9ce6',
      createdAt: dateArr[0].toISOString(),
      message: 'Added new job, “Database Administrator”'
    },
    {
      id: '16425702-cee1-4d4f-b683-65db137d11a0',
      createdAt: dateArr[1].toISOString(),
      message: 'Added new job, “Software Engineer”'
    },
    {
      id: '0c47ee1e-6695-49f1-87fe-94ff4e9a0cdc',
      createdAt: dateArr[2].toISOString(),
      message: 'Added new job, “Graphic Designer”'
    }
  ],
  companyDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
};

function renderEditIcon(id) {
  const isProfileOwner = AuthService.getProfile().id === id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return (
    <Link to={`/companies/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  )
}

export default function Company() {
  const { id } = useParams();
  const { companies } = useContext(CompanyContext);
  const { careers } = useContext(CareerContext);
  const [companyData, setCompanyData] = useState({});
  const [activeCareers, setActiveCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const candidate = companies.find(company => company.id === id); // TODO: API: Remove mock data
    setCompanyData({ ...candidate, ...mockExtendedCompanyData });
    setActiveCareers(careers.filter(career => career.clientCorporationID === id));
    setLoading(false);
  }, []);

  const locationString = `${companyData.address_city}, ${companyData.address_state}`;

  const headerRowStyles = 'flex mb-10 ';
  const headerIconStyles = 'h-12 w-12 mr-3 fill-lightGray';
  const headerRowTextStyles = 'text-xl font-bold text-black70%';
  const sectionHeaderStyles = 'font-bold text-h4 text-black70% mb-12 ';
  const hrStyles = 'mb-16 ';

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
            <h2 className='grow text-h2 font-bold'>{companyData.name}</h2>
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
      <hr className={hrStyles} />
      {/* History */}
      <History 
        historyArr={companyData.history}
        id={id}
        headerStyles={sectionHeaderStyles}
      />
      <hr className={hrStyles} />
      {/* Summary */}
      <h4 className={sectionHeaderStyles}>Summary</h4>
      <p className='text-xl mb-10'>{companyData.companyDescription}</p>
      <hr className={hrStyles} />
      {/* Active Jobs */}
      <div className='mb-24'>
        <h4 className={sectionHeaderStyles}>Active Jobs</h4>
        <ResultContainer
          type='job'
          results={activeCareers} />
      </div>
    </>
  )
}