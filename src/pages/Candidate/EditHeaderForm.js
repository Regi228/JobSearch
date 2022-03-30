import { useState } from 'react';
import { MdLocationOn, MdCancel, MdCheckCircle } from 'react-icons/md';
import PropTypes from 'prop-types';
import { FaPhoneAlt } from 'react-icons/fa';
import { FaUniversity } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { FiEdit } from 'react-icons/fi';

export default function EditHeaderForm({ candidateData, handleCandidateUpdate, setEditMode, iconStyles }) {
  const [formData, setFormData] = useState({
    id: candidateData.id,
    firstName: candidateData.firstName,
    lastName: candidateData.lastName,
    occupation: candidateData.occupation,
    companyName: candidateData.companyName,
    address_address1: candidateData.address_address1,
    address_address2: candidateData.address_address2,
    address_city: candidateData.address_city,
    address_state: candidateData.address_state,
    address_zip: candidateData.address_zip,
    phone: candidateData.phone,
    school: candidateData.school,
    email: candidateData.email,
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  const handleCancel = () => {
    console.log('cancel');
    setEditMode(false);
  }
  const handleSubmit = () => {
    console.log('submit for user id: ', candidateData.id);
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
          src={candidateData.avatar_url}
          alt='Candidate Avatar' />
        <FiEdit className='absolute top-0 right-0 h-12 w-12 stroke-blue' />
      </div>
      <div className='grow font-bold'>
        {/* First Name */}
        <div className='mb-6'>
          <label 
            className='text-h6 text-blue w-full'
            htmlFor='firstName'>
          First Name
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='firstName'
            name='firstName'
            placeholder={candidateData.firstName}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        {/* Last Name */}
        <div className='mb-6'>
          <label 
            className='text-h6 text-blue w-full'
            htmlFor='lastName'>
          Last Name
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='lastName'
            name='lastName'
            placeholder={candidateData.lastName}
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
            placeholder={candidateData.occupation}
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
            placeholder={candidateData.companyName}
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
                htmlFor='address_address1'>
              Address 1:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address_address1'
                name='address_address1'
                placeholder={candidateData.address_address1}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='address_address2'>
              Address 2:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address_address2'
                name='address_address2'
                placeholder={candidateData.address_address2}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='address_city'>
              City:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address_city'
                name='address_city'
                placeholder={candidateData.address_city}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='address_state'>
              State:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address_state'
                name='address_state'
                placeholder={candidateData.address_state}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-blue w-full'
                htmlFor='address_zip'>
              Zip:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address_zip'
                name='address_zip'
                placeholder={candidateData.address_zip}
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
            placeholder={candidateData.phone}
            className={inputStyles + 'ml-10 text-h6'} />
        </div>
        {/* School */}
        <div className='flex items-center justify-between mb-4'>
          <label
            className='text-h6 text-blue flex items-center'
            htmlFor='school'
          >
            <FaUniversity
              className={iconStyles + 'fill-blue'} />
              School:
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='school'
            placeholder={candidateData.school}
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
            placeholder={candidateData.email}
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
    avatar_url: PropTypes.string.isRequired,
    firstName: PropTypes.string.isRequired,
    lastName: PropTypes.string.isRequired,
    occupation: PropTypes.string.isRequired,
    companyName: PropTypes.string.isRequired,
    address_address1: PropTypes.string.isRequired,
    address_address2: PropTypes.string,
    address_city: PropTypes.string.isRequired,
    address_state: PropTypes.string.isRequired,
    address_zip: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    school: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired
  }),
  handleCandidateUpdate: PropTypes.func.isRequired,
  setEditMode: PropTypes.func.isRequired,
  iconStyles: PropTypes.string.isRequired,
}