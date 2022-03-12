import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MdLocationOn } from 'react-icons/md';
import { FaPhoneAlt } from 'react-icons/fa';
import { FaUniversity } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';
import bullhornIcon from '../../assets/images/bullhorn.webp';
// TODO: import API from '../../services/api';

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
    skillSet: 'JavaScript, React, PHP, SQL',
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
    skillSet: 'JavaScript, React, PHP, SQL',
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
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma',
    isLooking: false,
    isWarm: false,
  },
];

const mockExtendedCandidateData = {
  address_address1: '301 E Archer St',
  address_address2: 'Unit A',
  address_zip: '74120',
  bio: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  phone: '918-867-5309', // maybe 'mobile' instead?
  email: 'johndoe@email.com',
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

export default function Candidate() {
  const { id } = useParams();
  const [candidateData, setCandidateData] = useState({});

  useEffect(() => {
    const candidate = mockCandidateData.find(candidate => candidate.id === id);
    setCandidateData({ ...candidate, ...mockExtendedCandidateData });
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
    
  return (<>
    <section className='flex w-full'>
      <img
        className='w-100 h-100 mr-12'
        src={candidateData.avatar_url}
        alt='Candidate Avatar' />
      <div className='grow font-roboto font-bold'>
        <div className='flex items-center justify-between'>
          <h2 className='text-h2'>{candidateData.firstName} {candidateData.lastName}</h2>
          { renderAdditionalIcons(id) }
        </div>
        <p className='text-black70% text-xl mb-10'>{candidateData.occupation} @ {candidateData.companyName}</p>
        <div className='flex items-center mb-10'>
          <MdLocationOn
            className='w-12 h-12 mr-5'
            color='lightGray' />
          <p className='text-black70% text-xl'>{ buildAddress() }</p>
        </div>
        <div className='flex items-center mb-10'>
          <div className='flex items-center mr-20'>
            <FaPhoneAlt
              className='w-12 h-12 mr-5'
              color='lightGray' />
            <p className='text-black70% text-xl'>{candidateData.phone}</p>
          </div>
          <div className='flex items-center'>
            <FaUniversity
              className='w-12 h-12 mr-5'
              color='lightGray' />
            <p className='text-black70% text-xl'>{candidateData.school}</p>
          </div>
        </div>
        <div className='flex items-center mb-28'>
          <IoIosMail
            className='w-12 h-12 mr-5'
            color='lightGray' />
          <p className='text-black70% text-xl'>{candidateData.email}</p>
        </div>
      </div>
    </section>
    <hr />
  </>)
}