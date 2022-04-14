import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Dropdown from '../../components/UniversalDropdown';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';
import AddCandidate from './AddCandidate';

export default function AddUser() {
  // TODO: Add params to initiate with correct form when being routed from other page
  if ( AuthService.getUserRole() !== 'coordinator' ) {
    return <Navigate to={ROUTES.root} />
  }

  const [formType, setFormType] = useState('candidate');
  function handleDropdownChange(e) {
    console.log(e.target);
  }

  setFormType; //!
  return (<>
    <h2 className='text-h4 md:text-h2 text-blue font-bold mb-16 text-center'>
      <span>Add a new</span>
      <Dropdown
        inputStyles='text-h3 font-bold mx-4 p-2 border-lightGray border-solid border-2 rounded-2xl'
        name='formType'
        currentChosen={formType}
        choices={['Candidate', 'Company', 'Coordinator']}
        handleChange={handleDropdownChange}
        noDefault={true}
      />
      <span>user</span>
    </h2>
    <div className='flex w-full xl:max-w-400 px-15 xl:px-0 3xl:ml-10'>
      { renderFormByType(formType) }
    </div>
  </>)
}

function renderFormByType(formType) {
  switch (formType) {
    case 'candidate':
      return <AddCandidate />
    default:
      return <AddCandidate />
  }
}