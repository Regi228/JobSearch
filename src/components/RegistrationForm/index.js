/* eslint-disable no-unused-vars */
import { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import FormInput from '../FormInput';
import ChoiceTag from '../ChoiceTag';
import {
  roles as roleChoices,
  skills as skillChoices,
} from '../../utils/skillHierarchyMap';
import {
  inputValidation,
  formatFormObj,
  renderButtonOrLoading,
  renderErrorBlock,
  renderHeader
} from './utils';
import * as ROUTES from '../../routes';
import { uploadFile, registerUser } from '../../services/API';
import { CategoryContext } from '../../services/CategoryContext';
import { experienceMap } from '../../utils/dbFieldMapping';

const defaultState = {
  phone: '',
  expertise: '',
  roles: [],
  skills: [],
  experience: '',
  employmentPreference: '',
  workspace: '',
  linkedin: '',
  referredBy: '',
  resume: {},
  password: '',
  verifyPassword: '',
  terms: false
};
export default function RegistrationForm({ loggedIn }) {
  const {categories} = useContext(CategoryContext);
  const [formObj, setFormObj] = useState(defaultState);
  const [errors, setErrors] = useState([]);
  const [errorBlock, setErrorBlock] = useState('');
  const [submissionObject, setSubmissionObject] = useState({
    loading: false,
    success: false,
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(async () => { // Submit data
    // If loading object has been set to 'submitted', validate object and submit
    if ( submissionObject.loading ) {
      // Validation
      const newErrors = inputValidation(formObj);
      // Return and Re-render with errors if any are found
      if ( newErrors.length > 0 ) {
        setErrors(newErrors);
        setSubmissionObject({
          loading: false,
          success: false,
        });
        return;
      }

      // Attempt to upload resume before submitting user data
      const resumeURL = await uploadFile('resumes', formObj.resume);
      formObj.resume = resumeURL;

      // Format formObj
      const formattedFormObj = formatFormObj(formObj, categories);

      // Submit to backend
      const { result } = await registerUser(formattedFormObj);
      if ( result === true ) {
        // Set success to true if on add-candidate page, navigate user to login if not
        if ( location.pathname === '/add-candidate' ) {
          return setSubmissionObject({
            loading: false,
            success: true,
          })
        } else {
          return navigate(ROUTES.login);
        }
      } else {
        console.log('Error: ', result);
        setErrorBlock(result);
        setSubmissionObject({
          loading: false,
          success: false,
        });
      }
    }
  }, [submissionObject.loading]);

  useEffect(async () => { // Clear state after a couple seconds
    if ( submissionObject.success ) {
      setTimeout(() => {
        setFormObj(defaultState);
        setSubmissionObject({
          loading: false,
          success: false,
        });
      }, 2000);
    }
  }, [submissionObject.success])

  async function handleSubmit(event) {
    event.preventDefault();
    const { firstName, lastName, email, linkedin, password, verifyPassword } = event.target;
    setErrorBlock('');
    setErrors([]);
    setFormObj({
      ...formObj,
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      linkedin: linkedin.value,
      password: password.value,
      verifyPassword: verifyPassword.value,
    });
    setSubmissionObject({ // Setting loading to true triggers register API call in useEffect
      loading: true,
      success: false,
    });
  }

  function handleChange(name, value) {
    setFormObj({
      ...formObj,
      [name]: value,
    });
  }

  // Alter header and pronoun based on who is registering the new user
  const addType = location.pathname === '/add-user' ? 'coordinator' : 'candidate';
  const pronoun = addType === 'candidate' ? 'you' : 'they';
  const buttonString = addType === 'candidate' ? 'Join' : 'Add Candidate';

  // Conditional styles
  const userRegisterStyles = 'flex flex-col items-center w-3/4 vw-768:w-70% max-w-208 font-spaceGrotesk vw-768:py-16 vw-1024:py-24'
  const addCandidateStyles = 'flex flex-col items-center w-full font-spaceGrotesk'
  let containerStyles = addType === 'candidate' ? userRegisterStyles : addCandidateStyles;
  const loggedInContainerStyles = containerStyles += ' py-8';
  const midpointFlex = addType === 'candidate' ? 'w-full' : 'vw-900:flex justify-evenly';
  const midpointFlexLoggedIn = 'w-full flex flex-col vw-900:flex-row vw-900:px-12';
  const flexWidth = addType === 'candidate' ? 'w-full' : 'vw-900:w-1/3';
  const flexWidthLoggedIn = 'w-full vw-900:w-1/2 vw-900:mx-6';
  const buttonBaseStyles = 'h-20 bg-royalBlue text-center text-white my-4 ';
  const buttonStyles = buttonBaseStyles + (addType === 'candidate' ? 'w-full ' : 'w-100 ');
  const hrStyles = 'mb-15 border-medGray border border-solid';

  return (
    <form
      className={!loggedIn ? containerStyles : loggedInContainerStyles}
      onSubmit={handleSubmit}>
      { renderHeader(addType) }
      <div className={!loggedIn ? midpointFlex : midpointFlexLoggedIn}>
        <div className={!loggedIn ? flexWidth : flexWidthLoggedIn}>
          <FormInput
            type='text'
            name='firstName'
            label='First Name'
            required={true}
            error={errors.includes('firstName')}
          />
          <FormInput
            type='text'
            name='lastName'
            label='Last name'
            required={true}
            error={errors.includes('lastName')}
          />
          <FormInput
            type='text'
            name='email'
            label='Email'
            required={true}
            error={errors.includes('email')}
          />
          <FormInput
            type='text'
            name='phone'
            label='Phone'
            value={formObj.phone}
            onChange={handleChange}
            error={errors.includes('phone')}
          />
          <hr className={hrStyles} />
          <FormInput
            type='single-select'
            name='experience'
            label='Years of Experience'
            required={true}
            placeholder='Select'
            value={formObj.experience}
            onChange={handleChange}
            choiceObject={experienceMap}
            error={errors.includes('experience')}
          />
          <FormInput
            type='single-select'
            name='expertise'
            label='Expertise'
            required={true}
            placeholder='Select'
            value={formObj.expertise}
            onChange={handleChange}
            choices={categories}
            error={errors.includes('expertise')}
          />
          <FormInput
            type='multi-select'
            name='roles'
            label={`What roles are ${pronoun} interested in?`}
            required={true}
            placeholder='Select'
            value={formObj.roles}
            onChange={handleChange}
            choices={formObj.expertise ? roleChoices[formObj.expertise] : []}
            error={errors.includes('roles')}
          />
          <FormInput
            type='typeahead'
            dropdownType='tags'
            name='skills'
            label='Your skills (select at least 3)'
            placeholder='Select all that apply'
            required={true}
            value={formObj.skills}
            onChange={handleChange}
            choices={skillChoices}
            error={errors.includes('skills')}
          />
          <div className='bg-lightGrey flex flex-wrap pl-4 py-9 mt-8 mb-16 w-full'>
            {formObj.skills.length > 0 ? formObj.skills.map(skill =>
              <ChoiceTag
                key={skill}
                label={skill}
                isActive={true}
                handleClick={() => handleChange('skills', formObj.skills.filter(s => s !== skill))}
              />
            ) : <p className='text-midGrey text-md'>No skills selected</p>}
          </div>
        </div>
        <div className={!loggedIn ? flexWidth : flexWidthLoggedIn}>
          <FormInput
            type='text'
            name='linkedin'
            label='LinkedIn Profile link with https:// prefix'
            error={errors.includes('linkedin')}
          />
          <FormInput
            type='single-select'
            name='employmentPreference'
            label='Preferred Employment Type'
            required={true}
            placeholder='Select'
            value={formObj.employmentPreference}
            onChange={handleChange}
            choices={['Any', 'Full-Time', 'Contract']}
            error={errors.includes('employmentPreference')}
          />
          <FormInput
            type='single-select'
            name='workspace'
            label='Work Setting Preference (Remote, Office)'
            required={true}
            placeholder='Select'
            value={formObj.workspace}
            onChange={handleChange}
            choices={['Any', 'Remote', 'On Site', 'Hybrid']}
            error={errors.includes('workspace')}
          />
          {/* File input for resume */}
          <FormInput
            type='file'
            name='resume'
            label='Upload Resume (2mb max / Format: pdf,doc,docx,rtf)'
            placeholder='Select file...'
            value={formObj.resume}
            onChange={handleChange}
            error={errors.includes('resume')}
          />
          <hr className={hrStyles} />
          <FormInput
            type='password'
            name='password'
            label='Password'
            required={true}
            value={formObj.password}
            onChange={handleChange}
            error={errors.includes('password')}
          />
          <FormInput
            type='password'
            name='verifyPassword'
            label='Verify Password'
            required={true}
            value={formObj.verifyPassword}
            onChange={handleChange}
            error={errors.includes('verifyPassword')}
          />
          <hr className={hrStyles} />
          <FormInput
            type='text'
            name='referredBy'
            label={`How did ${pronoun} hear about us?`}
            value={formObj.referredBy}
            onChange={handleChange}
            error={errors.includes('referredBy')}
          />
          {/* Terms and Conditions */}
          <div className={`flex items-center mb-6 ${errors.includes('terms') ? 'border-rose-500 border-solid border rounded-md p-2' : ''}`}>
            <input
              type='checkbox'
              name='terms'
              id='terms'
              value={formObj.terms}
              onChange={(e) => handleChange(e.target.name, e.target.checked)}
              className='mr-4 h-7 w-7'
            />
            <p>
              <span>I have read and accept the </span>
              <a
                href={ROUTES.termsOfService}
                target='_blank'
                rel='noopener noreferrer'
                className='text-royalBlue underline'
              >
                Terms and Conditions
              </a>
            </p>
          </div>
        </div>
      </div>
      { renderErrorBlock(errorBlock) }
      { renderButtonOrLoading(submissionObject, buttonString, buttonStyles) }
    </form>
  )
}

RegistrationForm.propTypes = {
  header: PropTypes.string,
  loggedIn: PropTypes.bool
}
