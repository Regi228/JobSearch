import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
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

function renerAdditionalIcons() {
  return;
}

export default function Candidate() {
  const { id } = useParams();
  const [candidateData, setCandidateData] = useState({});

  useEffect(() => {
    const candidate = mockCandidateData.find(candidate => candidate.id === id);
    setCandidateData({ ...candidate, ...mockExtendedCandidateData });
  }, []);

  return (<>
    <section
      className='flex w-full'
    >
      <img
        className='w-100 h-100'
        src={candidateData.avatar_url}
        alt='Candidate Avatar' />
      <div>
        <div>
          <h2 className='font-roboto text-h2 font-bold'>{candidateData.firstName} {candidateData.lastName}</h2>
          { renerAdditionalIcons() }
        </div>
        <h2>{candidateData.occupation} @ {candidateData.companyName}</h2>
      </div>
    </section>
  </>)
}