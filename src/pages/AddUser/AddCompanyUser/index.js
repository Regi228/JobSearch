import { useState, useEffect } from 'react';
import { renderButtonOrLoading } from '../../../components/RegistrationForm/utils';
import { registerUser } from '../../../services/API';
import { validateInput } from '../utils';

export default function AddCompanyUser() {
  const [formObject, setFormObject] = useState( defaultState );
  const [submissionObject, setSubmissionObject] = useState({
    loading: false,
    success: false,
    errors: {},
  });
  
  // Submit form data when submissionObject.loading is set to true
  useEffect(async () => {
    if ( submissionObject.loading ) {
      const formObjectCopy = { ...formObject };
      delete formObjectCopy.verifyPassword;
      const data = await registerUser(formObject);
      if ( data.result === true ) {
        setSubmissionObject({
          loading: false,
          success: true,
          errors: {},
        });
      } else {
        const error = { submit: data.error }
        setSubmissionObject({
          loading: false,
          success: false,
          errors: error,
        });
      }
    }
  }, [submissionObject.loading]);

  // Clear form and success icon after 2 seconds
  useEffect(() => {
    if ( submissionObject.success ) {
      setTimeout(() => {
        setFormObject( defaultState );
        setSubmissionObject({
          loading: false,
          success: false,
          errors: {},
        });
      }, 2000);
    }
  }, [submissionObject.success]);

  function handleInputChange(e) {
    const { name, value } = e.target;

    // Error checking
    const newErrors = validateInput(
      name,
      value,
      submissionObject.errors,
      formObject.password
    );

    // Add errors to state if there are any
    if ( Object.keys(newErrors).length > 0 ) {
      setSubmissionObject({
        ...submissionObject,
        errors: newErrors,
      });
    }
    // Update form object with new value
    setFormObject({ ...formObject, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Check errors and set state appropriately
    const errors = validateObject(formObject);
    if ( Object.keys(errors).length > 0 ) {
      setSubmissionObject({ ...submissionObject, errors: errors });
      return;
    } else {
      setSubmissionObject({ ...submissionObject, loading: true });
    }
  }

  const inputStyles = 'w-80 vw-768:w-100 h-20 pl-4 mt-4 text-md vw-768:text-lg font-bold font-spaceGrotesk border-solid border-2 rounded-2xl ';
  const validInputStyles = inputStyles + 'border-lightGray ';
  const invalidInputStyles = inputStyles + 'border-rose-500 ';
  const buttonStyles = 'text-md vw-768:text-lg bg-royalBlue font-semibold text-white rounded-2xl px-6 py-4 font-spaceGrotesk';
  const buttonString = 'Add Company User';
  return (
    <form 
      className='flex flex-col items-center w-full vw-1280:max-w-400 px-15 vw-1280:px-0 3vw-1280:ml-10'
      onSubmit={handleSubmit}  
    >
      {/* First Name */}
      <input
        type='text'
        className={ submissionObject.errors.firstname ? invalidInputStyles : validInputStyles }
        name='firstname'
        placeholder='First Name'
        value={formObject.firstname}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.firstname }</p>
      {/* Last Name */}
      <input
        type='text'
        className={ submissionObject.errors.lastname ? invalidInputStyles : validInputStyles }
        name='lastname'
        placeholder='Last Name'
        value={formObject.lastname}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.lastname }</p>
      {/* Email */}
      <input
        type='text'
        className={ submissionObject.errors.email ? invalidInputStyles : validInputStyles }
        name='email'
        placeholder='Email'
        value={formObject.email}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.email }</p>
      {/* Company Name */}
      <input
        type='text'
        className={ submissionObject.errors.companyName ? invalidInputStyles : validInputStyles }
        name='companyName'
        placeholder='Company Name'
        value={formObject.companyName}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.companyName }</p>
      {/* Company URL */}
      <input
        type='text'
        className={ submissionObject.errors.companyURL ? invalidInputStyles : validInputStyles }
        name='companyURL'
        placeholder='Company URL'
        value={formObject.companyURL}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.companyURL }</p>
      {/* Password */}
      <input
        type='password'
        className={ submissionObject.errors.password ? invalidInputStyles : validInputStyles }
        name='password'
        placeholder='Password'
        value={formObject.password}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.password }</p>
      {/* Verify Password */}
      <input
        type='password'
        className={ submissionObject.errors.verifyPassword ? invalidInputStyles : validInputStyles }
        name='verifyPassword'
        placeholder='Verify Password'
        value={formObject.verifyPassword}
        onChange={handleInputChange}
      />
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk'>{ submissionObject.errors.verifyPassword }</p>
      {/* Add Button / Loading Spinner */}
      <p className='text-red-500 text-xs vw-768:text-sm font-spaceGrotesk mt-12'>{ submissionObject.errors.submit }</p>
      { renderButtonOrLoading( submissionObject, buttonString, buttonStyles ) }
    </form>
  )
}

const defaultState = {
  firstname: '',
  lastname: '',
  email: '',
  companyName: '',
  companyURL: '',
  password: '',
  verifyPassword: '',
  role: 'company'
}

function validateObject(formObject) {
  const errors = {};
  if ( !formObject.firstname ) {
    errors.firstname = 'First Name is required';
  }
  if ( !formObject.lastname ) {
    errors.lastname = 'Last Name is required';
  }
  if ( !formObject.email ) {
    errors.email = 'Email is required';
  }
  if ( !formObject.companyName ) {
    errors.companyName = 'Company Name is required';
  }
  if ( !formObject.companyURL ) {
    errors.companyURL = 'Company URL is required';
  }
  if ( !formObject.password ) {
    errors.password = 'Password is required';
  }
  if ( !formObject.verifyPassword ) {
    errors.verifyPassword = 'Please verify password';
  }
  if ( formObject.password !== formObject.verifyPassword ) {
    errors.password = 'Passwords do not match';
    errors.verifyPassword = 'Passwords do not match';
  }
  return errors;
}