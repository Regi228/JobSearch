import { useState } from 'react';
import { MdLocationOn, MdCancel, MdCheckCircle } from 'react-icons/md';
import PropTypes from 'prop-types';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';

export default function EditHeaderForm({ candidateData, handleCandidateUpdate, setEditMode, iconStyles }) {
  const [formData, setFormData] = useState({
    id: candidateData.id,
    firstname: candidateData.firstname,
    lastname: candidateData.lastname,
    occupation: candidateData.occupation,
    companyName: candidateData.companyName,
    address1: candidateData.address1,
    address2: candidateData.address2,
    city: candidateData.city,
    state: candidateData.state,
    zip: candidateData.zip,
    phone: candidateData.phone,
    email: candidateData.email,
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  const handleCancel = () => {
    setEditMode(false);
  }
  const handleSubmit = () => {
    handleCandidateUpdate(formData);
    setEditMode(false);
  }
  
  const inputStyles = 'border-lightGray border-solid border-2 rounded-2xl pl-4 ';

  return (
    <>
      <div className='relative mr-12'>
        {/* Avatar */}
        <img
          className='w-100 h-100'
          src={candidateData.avatar}
          alt='Candidate Avatar' />
        <FiEdit className='absolute top-0 right-0 h-12 w-12 stroke-blue' />
      </div>
      <div className='grow font-bold'>
        {/* First Name */}
        <div className='mb-6'>
          <label 
            className='text-h6 text-blue w-full'
            htmlFor='firstname'>
          First Name
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='firstname'
            name='firstname'
            value={candidateData.firstname}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        {/* Last Name */}
        <div className='mb-6'>
          <label 
            className='text-h6 text-blue w-full'
            htmlFor='lastname'>
          Last Name
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='lastname'
            name='lastname'
            value={candidateData.lastname}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        {/* Occupation */}
        <div className='mb-6'>
          <label 
            className='text-h6 text-blue w-full'
            htmlFor='occupation'>
          Occupation
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='occupation' 
            name='occupation' 
            value={candidateData.occupation}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        {/* Company */}
        <div className='mb-6'>
          <label 
            className='text-h6 text-blue w-full'
            htmlFor='companyName'>
          Company
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='companyName' 
            name='companyName' 
            value={candidateData.companyName}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        {/* Address */}
        <div className='mb-10'>
          <div className='flex items-center'>
            <MdLocationOn
              className={iconStyles + 'fill-blue'} />
            <h2 className='text-h6 text-blue'>Location</h2>
          </div>
          <div className='flex flex-col'>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='address1'>
              Address 1:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address1'
                name='address1'
                value={candidateData.address1}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='address2'>
              Address 2:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address2'
                name='address2'
                value={candidateData.address2}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='city'>
              City:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='city'
                name='city'
                value={candidateData.city}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='state'>
              State:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='state'
                name='state'
                value={candidateData.state}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='zip'>
              Zip:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='zip'
                name='zip'
                value={candidateData.zip}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
          </div>
        </div>
        {/* Phone */}
        <div className='flex items-center justify-between mb-4'>
          <label
            className='text-h6 text-blue flex items-center'
            htmlFor='phone'
          >
            <FaPhoneAlt
              className={iconStyles + 'fill-blue'} />
              Phone:
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='phone'
            value={candidateData.phone}
            className={inputStyles + 'ml-10 text-h6'} />
        </div>
        {/* Email */}
        <div className='flex items-center justify-between mb-4'>
          <label
            className='text-h6 text-blue flex items-center'
            htmlFor='email'
          >
            <IoIosMail
              className={iconStyles + 'fill-blue'} />
              Email:
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='email'
            value={candidateData.email}
            className={inputStyles + 'ml-10 text-h6'} />
        </div>
        {/* Cancel/Save Buttons */}
        <div className='flex justify-evenly mt-8'>
          <MdCancel 
            className='w-24 h-24 cursor-pointer fill-rose-500'
            onClick={handleCancel} />
          <MdCheckCircle 
            className='w-24 h-24 cursor-pointer fill-emerald-500'
            onClick={handleSubmit} />
        </div>
      </div>
    </>
  )
}

EditHeaderForm.propTypes = {
  candidateData: PropTypes.shape({
    id: PropTypes.string,
    avatar: PropTypes.string,
    firstname: PropTypes.string,
    lastname: PropTypes.string,
    occupation: PropTypes.string,
    companyName: PropTypes.string,
    address1: PropTypes.string,
    address2: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string
  }).isRequired,
  handleCandidateUpdate: PropTypes.func.isRequired,
  setEditMode: PropTypes.func.isRequired,
  iconStyles: PropTypes.string.isRequired,
}