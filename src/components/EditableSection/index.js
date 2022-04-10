import { useState } from 'react';
import PropTypes from 'prop-types';
import { startCase } from 'lodash';
import AuthService from '../../services/auth';
import { FiEdit } from 'react-icons/fi';
import { MdCancel, MdCheckCircle } from 'react-icons/md';

export default function EditableSection({ entityID, header, contentObjectProp, handleContentUpdate, headerStyles }) {
  const [contentObject, setContentObject] = useState(contentObjectProp);
  const [editMode, setEditMode] = useState(false);

  function handleSubmit() {
    setEditMode(false);
    handleContentUpdate; // TODO: API
    console.log(entityID, contentObject);
    // handleContentUpdate(entityID, contentObject);
  }

  function handlePropertyChange(property, value) {
    setContentObject({ ...contentObject, [property]: value });
  }

  return (
    <section className='relative mb-14'>
      <div>
        <h4 className={headerStyles}>{header}</h4>
        { renderEditIcons(editMode, setEditMode, entityID, handleSubmit) }
      </div>
      { renderTextOrInputs(editMode, contentObject, handlePropertyChange) }
    </section>
  )
}

EditableSection.propTypes = {
  entityID: PropTypes.string.isRequired,
  header: PropTypes.string.isRequired,
  contentObjectProp: PropTypes.object.isRequired,
  handleContentUpdate: PropTypes.func.isRequired,
  headerStyles: PropTypes.string.isRequired,
}

/* Components */
function UnlabeledContent({ contentText }) {
  return <p className='text-xl'>{contentText}</p>
}

UnlabeledContent.propTypes = {
  contentText: PropTypes.string,
}

function EditSummaryForm({ summaryText, setSummary }) {
  return <textarea 
    className='w-full h-96 text-xl resize-none border-lightGray border-solid border-2 rounded-2xl p-4'
    name='bio'
    onChange={setSummary}
    value={summaryText} />
}

EditSummaryForm.propTypes = {
  summaryText: PropTypes.string.isRequired,
  setSummary: PropTypes.func.isRequired,
}

function SectionContent({ contentObject }) {
  const singleProperty = Object.keys(contentObject).length === 1;
  const propertyName = singleProperty ? Object.keys(contentObject)[0] : '';
  
  const unlabeledContent = ['bio', 'primarySkills'];
  if ( singleProperty && unlabeledContent.includes(propertyName) ) {
    const contentString = !contentObject[propertyName] ? 'None provided' : contentObject[propertyName];
    return <UnlabeledContent unlabeledContent={contentString} />
  }
  return renderMultipleProperties(contentObject);
}

SectionContent.propTypes = {
  contentObject: PropTypes.object.isRequired,
}

function EditSectionForm({ contentObject, handlePropertyChange }) {
  function handleChange(e) {
    handlePropertyChange(e.target.name, e.target.value);
  }
  const singleProperty = Object.keys(contentObject).length === 1;
  const propertyName = singleProperty ? Object.keys(contentObject)[0] : '';
  
  if ( singleProperty && propertyName === 'bio' ) {
    return <EditSummaryForm 
      summaryText={contentObject[propertyName]}
      setSummary={handleChange} />
  }
  // if ( propertyName === 'primarySkills' ) {
  //   return <EditSkillsForm 
  //     skills={contentObject[propertyName]}
  //     handleChange={handleChange} />
  // }
  return (
    <div className='flex flex-col justify-items-between w-140'>
      { Object.entries(contentObject).map(([key, value]) => {
        const capitalizedKey = startCase(key);
        const labelString = `${capitalizedKey}:`;
        return (
          <div 
            key={key}
            className='flex justify-between items-center w-full mb-4'
          >
            <label 
              className='text-xl font-bold text-blue'
              htmlFor={key}
            >
              {labelString}
            </label>
            <input 
              className='w-100 text-xl border-lightGray border-solid border-2 rounded-2xl px-4 py-2'
              key={key}
              name={key}
              onChange={handleChange}
              value={value}
            />
          </div>
        )
      })}
    </div>
  )
}

EditSectionForm.propTypes = {
  contentObject: PropTypes.object.isRequired,
  handlePropertyChange: PropTypes.func.isRequired,
}

/* Render functions */
function renderMultipleProperties(contentObject) {
  return (<>
    { Object.entries(contentObject).map(([key, value]) => {
      if ( !value ) {
        return null;
      }
      const capitalizedKey = startCase(key);
      const labelString = `${capitalizedKey}:`;
      return (
        <div 
          key={key}
          className='flex text-xl text-black70% mb-2'
        >
          <p className='font-bold'>
            {labelString}
          </p>
          <span className='ml-4'>{value}</span>
        </div>
      )
    }) }
  </>)
}

function renderTextOrInputs(editMode, contentObject, handlePropertyChange) {
  if (editMode) {
    return <EditSectionForm 
      contentObject={contentObject} 
      handlePropertyChange={handlePropertyChange} />
  }
  return <SectionContent contentObject={contentObject} />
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