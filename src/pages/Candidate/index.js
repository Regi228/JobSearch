import { useState, useEffect } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import CareerProfileInfo from './CareerProfileInfo';
import LoadingSpinner from '../../components/LoadingSpinner';
import PageHeader from '../../components/PageHeader';
import CandidateCard from '../../features/ResultCard/CandidateCard';
import { getCandidateById, updateCandidate } from '../../services/API';
import AuthService from '../../services/auth';
import { formatCandidateData } from '../../utils/formatFunctions';
import { PreferenceItem } from './PreferenceItem';
import PersonalInfo from './PersonalInfo';
import { useCandidateContext } from '../../services/CandidateContext';
import { RiFolderUserLine as CandidatesIcon } from 'react-icons/ri';
import * as ROUTES from '../../routes';
import API from '../../services/API';
import PropTypes from 'prop-types';


const PREFERENCE_ITEMS = {
  activelyLooking: 'I\'m actively looking for a job',
  openToGetIntro: 'I\'m open to getting introductions from companies',
  willRelocate: 'I\'m willing to relocate to Tulsa OK',
  willReceiveNotification: 'Receive emails about relevant opportunities based on your profile'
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
    const formattedCandidate = formatCandidateData({ id, ...candidate });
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

  const headerText = role === 'candidate' ? 'My Profile' : 'Candidate Profile';

  if (loading) { return <LoadingSpinner /> }
  return (
    <div className='flex flex-col space-y-16'>
      {/* "My Profile"/"Candidate Profile" Header */}
      <PageHeader
        headerText={headerText}
        IconComponent={CandidatesIcon}
        classOverride='h-18 w-18'
        containerClassOverride='pt-2'
        backButton
      />
      {/* Candidate Card (Company and Coordinator) */}
      {role !== 'candidate' && 
        <CandidateCard
          data={candidateData}
          disableLink
        />
      }
      {/* My Preferences (Candidate Only) */}
      {isProfilePage &&
        <div className='border rounded-2xl bg-white p-12'>
          <h3 className='text-h5 font-medium mb-15 text-black70% font-spaceGrotesk'>My Preferences</h3>
          <PreferenceItem
            toggled={candidateData.activelyLooking}
            fieldName='activelyLooking'
            label={PREFERENCE_ITEMS.activelyLooking}
            onUpdate={handleCandidateUpdate} />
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
      {/* Career Profile Info (Only editable for Coordinators and Candidate) */}
      <div className='border rounded-2xl bg-white p-15'>
        <CareerProfileInfo
          role={role}
          candidateData={candidateData}
          handleCandidateUpdate={handleCandidateUpdate} />
      </div>
      {/* Personal Info (Candidate and Coordinator) */}
      <PersonalInfo
        role={role}
        candidateData={candidateData}
        handleCandidateUpdate={handleCandidateUpdate} />
      {/* Password Reset (Candidate and Coordinator) */}
      <PasswordResetButton
        role={role}
        candidateData={candidateData}
      />
    </div>
  )
}

const PasswordResetButton = ({role, candidateData}) => {
  if ( role === 'company' ) {
    return null;
  }
  const [response, setResponse] = useState('');
  const [condition, setCondition] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { email } = candidateData;
    const res = await API.post(ROUTES.APIaccountRecovery, {
      email: email
    });

    if ( res.data.result ) {
      setType('Please check your email for instructions', true);
    } else {
      setType(res.data.error, false);
    }
  };
  function setType(response, condition) {
    setCondition(condition);
    setResponse(response);
  }

  function renderResponse () {
    const successStyle = 'mb-4 text-success';
    const errorStyle = 'mb-4 text-error';
    if( response ) {
      return ( <div className={condition ? successStyle : errorStyle}>{response}</div> )
    }
  }
  return (
    <div className='flex flex-col space-y-8 mb-9 border rounded-2xl bg-white p-12'>
      <h3 className='text-xl'>Password</h3>
      <div className='flex flex-col space-y-8'>
        <button
          className='h-20 w-150 bg-royalBlue text-center text-white text-md px-12 rounded-lg'
          onClick={handleSubmit}
        >
          Request Password Reset
        </button>
      
        {renderResponse()}
      </div>
    </div>
  )
}

PasswordResetButton.propTypes = {
  role: PropTypes.string,
  candidateData: PropTypes.object.isRequired
};
