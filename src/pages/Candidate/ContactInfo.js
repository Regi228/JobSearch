import { useState } from 'react';
import PropTypes from 'prop-types';
import AuthService from '../../services/auth';
import { FiEdit } from 'react-icons/fi';
import { MdCancel, MdCheckCircle } from 'react-icons/md';

function ContactInfoContent({ contactInfo }) {
  return (<>
    { Object.values(contactInfo).map((value) => {
      return (
        <p 
          className='text-xl'
          key={value}
        >
          {value}
        </p>
      )
    }) }
  </>)
}

ContactInfoContent.propTypes = {
  contactInfo: PropTypes.shape({
    email: PropTypes.string,
    phone: PropTypes.string,
  }).isRequired,
}

function EditContactInfoForm({ contactInfo, handlePropertyChange }) {
  function handleChange(e) {
    handlePropertyChange(e.target.name, e.target.value);
  }

  return (
    <div className='flex flex-col justify-items-between w-140'>
      { Object.entries(contactInfo).map(([key, value]) => {
        const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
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

EditContactInfoForm.propTypes = {
  contactInfo: PropTypes.shape({
    email: PropTypes.string,
    phone: PropTypes.string,
  }).isRequired,
  handlePropertyChange: PropTypes.func.isRequired,
}

export default function ContactInfo({ entityID, contactInfoObj, handleContactInfoUpdate, headerStyles }) {
  const [contactInfo, setContactInfo] = useState(contactInfoObj);
  const [editMode, setEditMode] = useState(false);

  function handleSubmit() {
    setEditMode(false);
    handleContactInfoUpdate(entityID, contactInfo);
  }

  function handlePropertyChange(property, value) {
    setContactInfo({ ...contactInfo, [property]: value });
  }

  return (
    <section className='relative mb-14'>
      <div>
        <h4 className={headerStyles}>Contact Info</h4>
        { renderEditIcons(editMode, setEditMode, entityID, handleSubmit) }
      </div>
      { renderTextOrInputs(editMode, contactInfo, handlePropertyChange) }
    </section>
  )
}

ContactInfo.propTypes = {
  entityID: PropTypes.string.isRequired,
  contactInfoObj: PropTypes.object.isRequired,
  handleContactInfoUpdate: PropTypes.func.isRequired,
  headerStyles: PropTypes.string.isRequired,
}

function renderTextOrInputs(editMode, contactInfo, handlePropertyChange) {
  if (editMode) {
    return <EditContactInfoForm 
      contactInfo={contactInfo} 
      handlePropertyChange={handlePropertyChange} />
  }
  return <ContactInfoContent contactInfo={contactInfo} />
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