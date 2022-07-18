import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Dropdown from '../../components/UniversalDropdown';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';
import AddCandidate from './AddCandidate';
import AddCompanyUser from './AddCompanyUser';
import AddCoordinator from './AddCoordinator';

export default function AddUser() {
  // TODO: Add params to initiate with correct form when being routed from other page
  if ( AuthService.getUserRole() !== 'coordinator' ) {
    return <Navigate to={ROUTES.root} />
  }

  const [formType, setFormType] = useState('Candidate');
  function handleDropdownChange(e) {
    setFormType(e.target.value);
  }

  return (<>
    <h2 className='text-h4 vw-768:text-h2 text-royalBlue font-bold mb-16 text-center'>
      <span>Add a new</span>
      <Dropdown
        inputStyles='text-h5 vw-768:text-h3 font-bold mx-4 p-2 border-lightGrey border-solid border-2 rounded-2xl'
        name='formType'
        currentChosen={formType}
        choices={['Candidate', 'Company', 'Coordinator']}
        handleChange={handleDropdownChange}
        noDefault={true}
      />
      <span>user</span>
    </h2>
    <div className='flex w-full vw-1280:max-w-400 px-15 vw-1280:px-0 3vw-1280:ml-10'>
      { renderFormByType(formType) }
    </div>
  </>)
}

function renderFormByType(formType) {
  switch (formType) {
    case 'Candidate':
      return <AddCandidate />
    case 'Company':
      return <AddCompanyUser />
    case 'Coordinator':
      return <AddCoordinator />
    default:
      return <AddCandidate />
  }
}