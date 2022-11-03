import { useState } from 'react';
import PropTypes from 'prop-types';
import EditCareerProfileInfoForm from './EditCareerProfileInfoForm';
const iconStyles = 'w-12 h-12 mr-5 ';

export default function CareerProfileInfo({ candidateData, handleCandidateUpdate, role }) {
  const [editMode, setEditMode] = useState(false);
  return (
    <>
      <section className='flex w-full mb-10'>
        <EditCareerProfileInfoForm
          candidateData={candidateData}
          handleCandidateUpdate={handleCandidateUpdate}
          setEditMode={setEditMode}
          iconStyles={iconStyles}
          editMode={editMode}
          role={role}
        />
      </section>
    </>
  )
}

CareerProfileInfo.propTypes = {
  candidateData: PropTypes.object.isRequired,
  handleCandidateUpdate: PropTypes.func.isRequired,
  role: PropTypes.string.isRequired
}
