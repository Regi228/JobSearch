import { useState } from 'react';
import PropTypes from 'prop-types';
import AuthService from '../../services/auth';
import { FiEdit } from 'react-icons/fi';
import { MdCancel, MdCheckCircle } from 'react-icons/md';


function SummaryText({ summaryText }) {
  return <p className='text-xl'>{summaryText}</p>
}

SummaryText.propTypes = {
  summaryText: PropTypes.string.isRequired,
}

function EditSummaryForm({ summaryText, setSummary }) {
  function handleChange(e) {
    setSummary(e.target.value);
  }
  return <textarea 
    className='w-full h-96 text-xl resize-none border-lightGray border-solid border-2 rounded-2xl p-4'
    onChange={handleChange}
    value={summaryText} />
}

EditSummaryForm.propTypes = {
  summaryText: PropTypes.string.isRequired,
  setSummary: PropTypes.func.isRequired,
}

export default function Summary({ entityID, summaryText, handleSummaryUpdate, headerStyles }) {
  const [summary, setSummary] = useState(summaryText);
  const [editMode, setEditMode] = useState(false);
  
  function handleSubmit() {
    setEditMode(false);
    handleSummaryUpdate(entityID, summary);
  }

  return (
    <section className='relative mb-14'>
      <div>
        <h4 className={headerStyles}>Summary</h4>
        { renderEditIcons(editMode, setEditMode, entityID, handleSubmit) }
      </div>
      { renderTextOrInput(editMode, summary, setSummary) }
    </section>
  )
}

Summary.propTypes = {
  entityID: PropTypes.string.isRequired,
  summaryText: PropTypes.string.isRequired,
  handleSummaryUpdate: PropTypes.func.isRequired,
  headerStyles: PropTypes.string.isRequired,
}

function renderTextOrInput(editMode, summary, setSummary) {
  if (editMode) {
    return <EditSummaryForm 
      summaryText={summary} 
      setSummary={setSummary} />
  }
  return <SummaryText summaryText={summary} />
}

function renderEditIcons(editMode, setEditMode, entityID, handleSubmit) {
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  const isProfileOwner = AuthService.getProfile().id === entityID;

  function handleEditClick() {
    setEditMode(true);
  }

  function handleCancel() {
    setEditMode(false);
  }

  function handleSave() {
    handleSubmit();
  }

  if ( isCoordinator || isProfileOwner ) {
    if ( editMode ) {
      return <div className='absolute top-0 right-0 w-50 flex justify-between'>
        <MdCancel 
          className='w-20 h-20 cursor-pointer fill-rose-500'
          onClick={handleCancel} />
        <MdCheckCircle 
          className='w-20 h-20 cursor-pointer fill-emerald-500'
          onClick={handleSave} />
      </div>
    } else {
      return <FiEdit 
        className='absolute top-0 right-0 h-18 w-18 stroke-blue cursor-pointer'
        onClick={handleEditClick} />
    }
  }
  return null;
}