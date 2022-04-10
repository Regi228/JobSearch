import { useState, useEffect, useContext } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Header from './Header';
import EditableSection from '../../components/EditableSection';
import History from '../../components/History';
import ReferralSearch from '../../components/ReferralSearch';
import DocViewer, { DocViewerRenderers } from 'react-doc-viewer';
// TODO: API: import API from '../../services/api';
import dummyPDF from '../../temp/dummy.pdf';
// import dummyDOCX from '../../temp/dummy.docx';
import { CandidateContext } from '../../services/CandidateContext'; // TODO: API: Remove mock data
import AuthService from '../../services/auth';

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
  // Redirect if userRole is 'candidate', candidates should not be able to see other candidates
  const { role } = AuthService.getProfile();
  if (role === 'candidate') {
    return <Navigate to='/' />
  }

  const { candidates, handleCandidateUpdate } = useContext(CandidateContext); // TODO: API: Remove mock data
  const { id } = useParams();
  const [candidateData, setCandidateData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const candidate = candidates.find(candidate => candidate.id === id); // TODO: API: Remove mock data
    setCandidateData({ id, ...candidate, ...mockExtendedCandidateData });
    setLoading(false);
  }, [candidates]);

  const hrStyles = 'mb-12 ';
  const headerStyles = 'text-h4 font-bold text-black70% mb-12';

  const contactInfoObj = {
    phone: candidateData.phone,
    email: candidateData.email,
  };
  
  if (loading) { return <div>Loading...</div> } // TODO: Loading spinner
  return (<>
    <Header 
      candidateData={candidateData}
      handleCandidateUpdate={handleCandidateUpdate} />
    <hr className={hrStyles} />
    <History 
      historyArr={candidateData.history}
      id={id}
      headerStyles={headerStyles}
    />
    <hr className={hrStyles} />
    {/* Summary */}
    <EditableSection
      entityID={id}
      header='Summary'
      contentObjectProp={ { bio: candidateData.bio } }
      handleContentUpdate={handleCandidateUpdate}
      headerStyles={headerStyles} />
    <hr className={hrStyles} />
    {/* Contact Info */}
    <EditableSection
      entityID={id}
      header='Contact Info'
      contentObjectProp={contactInfoObj}
      handleContentUpdate={handleCandidateUpdate}
      headerStyles={headerStyles} />
    <hr className={hrStyles} />
    {/* Skills */}
    <EditableSection
      entityID={id}
      header='Skills'
      contentObjectProp={ { primarySkills: candidateData.primarySkills } }
      handleContentUpdate={handleCandidateUpdate}
      headerStyles={headerStyles} />
    <hr className={hrStyles} />
    {/* Refer Jobs */}
    <section className='mb-14'>
      <h4 className={headerStyles}>{'Refer Job(s)'}</h4>{/* Needs to be a string in brackets, otherwise parentheses cause an error */}
      <ReferralSearch />
    </section>
    <hr className={hrStyles} />
    {/* Expertise */}
    <section className='mb-14'>
      <h4 className={headerStyles}>Expertise</h4>
      <p className='text-xl'>{candidateData.expertise}</p>
    </section>
    <EditableSection
      entityID={id}
      header='Expertise'
      contentObjectProp={ { expertise: candidateData.expertise } }
      handleContentUpdate={handleCandidateUpdate}
      headerStyles={headerStyles} />
    <hr className={hrStyles} />
    {/* Resume */}
    <section className='mb-14'>
      <h4 className={headerStyles}>Resume</h4>
      { renderResumePreview(candidateData.resumeURL) }
    </section>
  </>)
}