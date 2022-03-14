import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MdLocationOn } from 'react-icons/md';
import { FaPhoneAlt } from 'react-icons/fa';
import { FaUniversity } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';
import bullhornIcon from '../../assets/images/bullhorn.webp';
import History from '../../components/History';
import ReferralSearch from '../../components/ReferralSearch';
import DocViewer, { DocViewerRenderers } from 'react-doc-viewer';
// TODO: import API from '../../services/api';
import dummyPDF from '../../temp/dummy.pdf';
// import dummyDOCX from '../../temp/dummy.docx';

const mockCandidateData = [
  {
    id: 'cb4f35ed-db88-410f-beb0-a6a449135f75',
    firstName: 'Zach',
    lastName: 'Alvstad',
    linkedin_url: 'https://www.linkedin.com/',
    avatar_url: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/zach_3_t1naqe.webp', // Missing from Bullhorn Schema
    occupation: 'Software Engineer',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    primarySkills: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: true,
    isWarm: true,
  },
  {
    id: 'b5a00114-1d3d-40f3-afb9-fc542fa22af6',
    firstName: 'Lee',
    lastName: 'Easton',
    linkedin_url: 'https://www.linkedin.com/',
    avatar_url: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/lee_5_swk4qj.webp', // Missing from Bullhorn Schema
    occupation: 'Owner / President',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    primarySkills: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: false,
    isWarm: true,
  },
  {
    id: '53dde141-ac80-4eee-af38-5497ee1c85d5',
    firstName: 'Rachel',
    lastName: 'McAlpin',
    linkedin_url: 'https://www.linkedin.com/',
    avatar_url: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/rachel_2_fekvfg.webp', // Missing from Bullhorn Schema
    occupation: 'Project Manager',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    primarySkills: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma',
    isLooking: false,
    isWarm: false,
  },
];

// Mock date generator
const dateArr = [];
for (let i = 0; i < 6; i++) {
  const date = new Date();
  if (i === 1) { date.setHours(date.getHours() - 2); }
  else if (i === 2) { date.setDate(date.getDate() - 1); }
  else { date.setMonth(date.getMonth() - i); }
  dateArr.push(date);
}

const mockExtendedCandidateData = {
  address_address1: '301 E Archer St',
  address_address2: 'Unit A',
  address_zip: '74120',
  bio: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  phone: '918-867-5309', // maybe 'mobile' instead?
  email: 'johndoe@email.com',
  expertise: 'Software and Engineering',
  resumeURL: dummyPDF,
  history: [
    {
      id: '1b5f24c6-4a99-409b-8f05-06353e5d9ce6',
      createdAt: dateArr[0].toISOString(),
      message: 'Applied for GitWit\'s {careerName} position',
      careerId: 'a5395eb9-31c2-48ec-93ea-75d5230defc2',
      careerName: 'Software Engineer'
    },
    {
      id: '16425702-cee1-4d4f-b683-65db137d11a0',
      createdAt: dateArr[1].toISOString(),
      message: 'Viewed GitWit\'s {careerName} listing',
      careerId: '2d641494-2102-4477-b8f2-af67ae6e37f1',
      careerName: 'Software Engineer'
    },
    {
      id: '0c47ee1e-6695-49f1-87fe-94ff4e9a0cdc',
      createdAt: dateArr[2].toISOString(),
      message: 'Megan Thomas pushed GitWit\'s {careerName} listing to Zach Alvstad',
      careerId: 'd2656b55-7bd6-46d6-aee2-8f0f3005a965',
      careerName: 'Software Engineer'
    },
    {
      id: 'c0ab9a56-f28d-4cbe-bb6e-40a051a410b1',
      createdAt: dateArr[3].toISOString(),
      message: 'Updated address to: 301 E Archer St, Tulsa, OK 74120'
    },
    {
      id: 'bbf80761-4e4e-4c6e-9c4d-d2a9c84df436',
      createdAt: dateArr[4].toISOString(),
      message: 'Added phone #: 918-234-5678'
    },
    {
      id: 'c1b17bfe-b24e-4db2-9092-4c41645a3048',
      createdAt: dateArr[5].toISOString(),
      message: 'Created Profile'
    },
  ]
};

function renderBullHornIcon() {
  return (
    <img 
      src={ bullhornIcon }
      className='h-20 w-30'
      alt="bullhorn"
    />
  );
}

function renderAdditionalIcons(id) {
  return <div className='flex'>
    { renderBullHornIcon() }
    <Link to={`/candidates/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  </div>;
}

function renderResumePreview(resumeURL) {
  return <DocViewer 
    documents={ [{ uri: resumeURL}] } // Requires an array of objects with URIs 
    pluginRenderers={ DocViewerRenderers }
    config={{
      header: {
        disableFileName: true,
      }
    }}/>;
}

export default function Candidate() {
  const { id } = useParams();
  const [candidateData, setCandidateData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const candidate = mockCandidateData.find(candidate => candidate.id === id);
    setCandidateData({ ...candidate, ...mockExtendedCandidateData });
    setLoading(false);
  }, []);

  const buildAddress = () => {
    const { address_address1, address_address2, address_city, address_state, address_zip } = candidateData;
    const addressArr = [address_address1, address_address2, address_city, address_state, address_zip];
    let address = '';
    addressArr.forEach(line => {
      if (line) {
        address += `${line}, `;
      }
    });
    return address.slice(0, -2);
  };

  const iconStyles = 'w-12 h-12 mr-5 ';
  const subtextStyles = 'text-black70% text-xl ';
  const hrStyles = 'mb-12 ';
  const headerStyles = 'text-h4 font-bold text-black70% mb-12';
  
  if (loading) { return <div>Loading...</div> } // TODO: Loading spinner
  return (<>
    <section className='flex w-full'>
      <img
        className='w-100 h-100 mr-12'
        src={candidateData.avatar_url}
        alt='Candidate Avatar' />
      <div className='grow font-bold'>
        <div className='flex items-center justify-between'>
          <h2 className='text-h2'>{candidateData.firstName} {candidateData.lastName}</h2>
          { renderAdditionalIcons(id) }
        </div>
        <p className={subtextStyles + 'mb-10'}>{candidateData.occupation} @ {candidateData.companyName}</p>
        <div className='flex items-center mb-10'>
          <MdLocationOn
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{ buildAddress() }</p>
        </div>
        <div className='flex items-center mb-10'>
          <div className='flex items-center mr-20'>
            <FaPhoneAlt
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{candidateData.phone}</p>
          </div>
          <div className='flex items-center'>
            <FaUniversity
              className={iconStyles}
              color='lightGray' />
            <p className={subtextStyles}>{candidateData.school}</p>
          </div>
        </div>
        <div className='flex items-center mb-28'>
          <IoIosMail
            className={iconStyles}
            color='lightGray' />
          <p className={subtextStyles}>{candidateData.email}</p>
        </div>
      </div>
    </section>
    <hr className={hrStyles} />
    <History 
      historyArr={candidateData.history}
      id={id}
      headerStyles={headerStyles}
    />
    <hr className={hrStyles} />
    <section className='mb-14'>
      <h4 className={headerStyles}>Summary</h4>
      <p className='text-xl'>{candidateData.bio}</p>
    </section>
    <hr className={hrStyles} />
    <section className='mb-14'>
      <h4 className={headerStyles}>Contact Info</h4>
      <p className='text-xl'>{candidateData.phone}</p>
      <p className='text-xl'>{candidateData.email}</p>
    </section>
    <hr className={hrStyles} />
    <section className='mb-14'>
      <h4 className={headerStyles}>Keywords</h4>
      <p className='text-xl font-bold text-black70%'>Skills: <span className='text-cyan'>{candidateData.primarySkills}</span></p>
    </section>
    <hr className={hrStyles} />
    <section className='mb-14'>
      <h4 className={headerStyles}>{'Refer Job(s)'}</h4>{/* Needs to be a string in brackets, otherwise parentheses cause an error */}
      <ReferralSearch />
    </section>
    <hr className={hrStyles} />
    <section className='mb-14'>
      <h4 className={headerStyles}>Expertise</h4>
      <p className='text-xl'>{candidateData.expertise}</p>
    </section>
    <hr className={hrStyles} />
    <section className='mb-14'>
      <h4 className={headerStyles}>Resume</h4>
      { renderResumePreview(candidateData.resumeURL) }
    </section>
  </>)
}