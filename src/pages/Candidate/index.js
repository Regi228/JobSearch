import { useState, useEffect } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import Header from './Header';
import EditableSection from '../../components/EditableSection';
import History from '../../components/History';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getCandidateById, updateCandidate } from '../../services/API';
import AuthService from '../../services/auth';
import { formatCandidateData, formatPhoneNumber } from '../../utils/formatFunctions';
import { PreferenceItem } from './PreferenceItem';
import { useCandidateContext } from '../../services/CandidateContext';

const PREFERENCE_ITEMS = {
  activeLooking: 'I’m actively looking for a job',
  openToGetIntro: "I'm open to getting introductions from companies",
  willRelocate: "I’m willing to relocate to Tulsa OK",
  willReceiveNotification: "Receive emails about relevant opportunities based on your profile"
}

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

export default function Candidate() {
  // Redirect if userRole is 'candidate' unless it's their profile, candidates should not be able to see other candidates
  const { role } = AuthService.getProfile();
  const { setCurrentUser } = useCandidateContext()
  const path = useLocation().pathname;
  const isProfilePage = path === '/profile';
  if (role === 'candidate' && !isProfilePage) {
    return <Navigate to='/' />
  }

  const id = !isProfilePage ? path.split('/')[2] : AuthService.getProfile().user_id;
  const [candidateData, setCandidateData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    const candidate = await getCandidateById(id);
    const formattedCandidate = formatCandidateData({ id, ...candidate, ...mockExtendedCandidateData });
    setCandidateData(formattedCandidate);
    setLoading(false);
  }, []);

  async function handleCandidateUpdate(updateObject) {
    const formattedUpdateObject = {};
    Object.keys(updateObject).forEach(key => {
      if (updateObject[key] === '') {
        updateObject[key] = null;
      }
      if (updateObject[key] !== candidateData[key]) {
        formattedUpdateObject[key] = updateObject[key];
      }
    });
    const formatUserObjectForRender = formatCandidateData({ ...candidateData, ...updateObject });
    setCandidateData(formatUserObjectForRender);
    const response = await updateCandidate(formattedUpdateObject, candidateData.id);
    if (isProfilePage) {
      setCurrentUser({...response.data})
    }
    if (response.result === false) {
      console.log('Error updating candidate: ', response.error);
    }
  }

  const hrStyles = 'mb-12 ';
  const baseHeaderStyles = 'text-h4 font-bold text-black70% ';
  const headerStyles = baseHeaderStyles + 'mb-12';

  const contactInfoObj = {
    phone: formatPhoneNumber(candidateData.phone),
    email: candidateData.email,
  };

  if (loading) { return <LoadingSpinner /> }
  return (
    <div>
      {isProfilePage &&
        <div className='mb-9 border rounded-xl bg-white p-12'>
          <h3 className='text-h5 font-medium mb-15 text-black70% font-spaceGrotesk'>My Preferences</h3>
          <PreferenceItem
            toggled={candidateData.willRelocate}
            fieldName='willRelocate'
            label={PREFERENCE_ITEMS.willRelocate}
            onUpdate={handleCandidateUpdate} />
          <PreferenceItem
            toggled={candidateData.willReceiveNotification}
            fieldName='willReceiveNotification'
            label={PREFERENCE_ITEMS.willReceiveNotification}
            onUpdate={handleCandidateUpdate} />
        </div>
      }
      <div className='border rounded-xl bg-white p-15'>
        <h3 className='text-h5 font-medium mb-15 text-black70% font-spaceGrotesk'>Carrer Profile Info</h3>
        <Header
          candidateData={candidateData}
          handleCandidateUpdate={handleCandidateUpdate} />
        <hr className={hrStyles} />
        <History
          historyArr={candidateData.history}
          id={id}
          headerStyles={headerStyles}
          hrStyles={hrStyles}
        />
        {/* Comments */}
        <EditableSection
          entityID={id}
          header='Comments'
          contentObjectProp={{ comments: candidateData.comments }}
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
          contentObjectProp={isProfilePage ? { skills: candidateData.skills } : { primarySkills: candidateData.primarySkills }}
          handleContentUpdate={handleCandidateUpdate}
          headerStyles={headerStyles} />
        <hr className={hrStyles} />
        {/* Expertise */}
        <EditableSection
          entityID={id}
          header='Expertise'
          contentObjectProp={{ expertise: candidateData.expertise }}
          handleContentUpdate={handleCandidateUpdate}
          headerStyles={headerStyles} />
        <hr className={hrStyles} />
        {/* Resume */}
        {/* <EditableSection
        entityID={id}
        header='Resume'
        contentObjectProp={ { resume: candidateData.resume } }
        handleContentUpdate={handleCandidateUpdate}
        headerStyles={headerStyles} /> */}
      </div>
    </div>
  )
}
