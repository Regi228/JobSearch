import { useState, useContext } from 'react';
import { CategoryContext } from '../../services/CategoryContext';
import PropTypes from 'prop-types';
import { uploadFile, appendPathToBaseUrl } from '../../services/API';
import FormInput from '../../components/FormInput';
import {
  skills as skillChoices,
  roles as roleChoices,
} from '../../utils/skillHierarchyMap';
import { experienceMap } from '../../utils/dbFieldMapping';
import { BiUpload as UploadIcon } from 'react-icons/bi';
import { AiFillFilePdf as PDFIcon } from 'react-icons/ai';
import { FiEdit } from 'react-icons/fi';
import AuthService from '../../services/auth';


export default function EditCareerProfileInfoForm({ candidateData, handleCandidateUpdate, setEditMode, editMode, iconStyles }) {
  const [formData, setFormData] = useState({
    id: candidateData.id,
    avatar: candidateData.avatar || '',
    firstname: candidateData.firstname || '',
    lastname: candidateData.lastname || '',
    occupation: candidateData.occupation || '',
    companyName: candidateData.companyName || '',
    address1: candidateData.address1 || '',
    address2: candidateData.address2 || '',
    city: candidateData.city || '',
    state: candidateData.state || '',
    zip: candidateData.zip || '',
    phone: candidateData.phone || '',
    expertise: candidateData.expertise || '',
    summary: candidateData?.summary || '',
    workspace: candidateData?.workspace || '',
    experience: candidateData?.experience || '',
    skills: candidateData?.skills?.split(',') || [],
    linkedin: candidateData?.linkedin || '',
    resume: candidateData?.resume || '',
  });

  console.log({ candidateData })

  const {categories} = useContext(CategoryContext);
  const [useExistingResume, setUseExistingResume] = useState(false);
  console.log({ useExistingResume })

  function handleChange(name, value) {
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  const handleInputChange = async (event) => {
    const { name, value } = event.target;
    if ( name === 'avatar' ) {
      const imageToUpload = event.target.files[0];
      const newPath = await uploadFile('avatars', imageToUpload);
      console.log(newPath);
      return setFormData({ ...formData, [name]: newPath });
    }
    setFormData({ ...formData, [name]: value });
  }

  const handleCancel = () => {
    setEditMode(false);
  }
  const handleSubmit = () => {
    handleCandidateUpdate(formData);
    setEditMode(false);
  }

  console.log({ handleCancel, handleSubmit, iconStyles})

  function handleFileInputChange(e) {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
    setUseExistingResume(false)
  }

  const disabled = !editMode
  const disabledStyles = disabled ? 'disabled cursor-not-allowed opacity-50' : '';
  
  const avatarUrl = appendPathToBaseUrl(formData.avatar);
  const inputStyles = `border-lightGrey border-solid border-2 rounded-2xl pl-4 ${disabledStyles}`;
  return (
    <div className={`flex flex-col w-full`}>
      <div className='flex flex-row justify-between items-center'>
        <h3 className='text-h5 font-medium mb-15 text-black70% font-spaceGrotesk'>Career Profile Info</h3>
        { !editMode && renderEditIcon(candidateData, setEditMode) }
      </div>
      <div className='flex flex-col mr-12'>
        {/* Avatar */}
        <img
          className='w-64 h-64 mb-16'
          src={avatarUrl}
          alt='Candidate Avatar' 
          title={`${formData.firstname} ${formData.lastname}`}  
        />
        {editMode && <div className='mt-4'>
          <input 
            className={inputStyles + 'w-100 py-2'}
            type='file'
            name='avatar'
            onChange={handleInputChange}
            disabled={disabled}
          />
        </div>}
      </div>
      <div className='grow font-bold w-full'>
        <label htmlFor='summary'>
          <p>My Summary</p>
          <textarea
            className={`${inputStyles} h-60 w-full bg-gray-100`}
            name='summary'
            value={formData.summary}
            onChange={handleInputChange}
            disabled={disabled}
          />
        </label>

        <FormInput
          type='single-select'
          name='expertise'
          label='Expertise'
          required={true}
          placeholder='Select'
          value={formData.expertise}
          onChange={(_, choice) => setFormData({ ...formData, expertise: choice })}
          choices={categories}
          disabled={disabled}
        />

        <FormInput
          type='multi-select'
          name='roles'
          label={`What roles are you interested in?`}
          required={true}
          placeholder='Select'
          value={formData.roles || []}
          onChange={handleChange}
          choices={formData.expertise ? roleChoices[formData.expertise] : []}
          disabled={disabled}
        />

        <FormInput
          type='single-select'
          name='experience'
          label='Years of Experience'
          required={true}
          placeholder='Select'
          value={formData.experience}
          onChange={handleChange}
          choiceObject={experienceMap}
          disabled={disabled}
        />

        <FormInput
          type='single-select'
          name='workspace'
          label='Work Setting Preference'
          required={true}
          placeholder='Select'
          value={formData.workspace}
          onChange={handleChange}
          choices={['Any', 'Remote', 'On Site', 'Hybrid']}
          disabled={disabled}
        />

        <FormInput
          type='typeahead'
          dropdownType='tags'
          name='skills'
          label='Skills (3 Minimum)'
          placeholder='Select all that apply'
          required={true}
          value={formData.skills || []}
          onChange={handleChange}
          choices={skillChoices || []}
          disabled={disabled}
        />
        
        <div className='pt-16'>
          <FormInput
            type='text'
            name='linkedin'
            value={formData.linkedin}
            onChange={handleChange}
            label='LinkedIn Profile link with https:// prefix'
            disabled={disabled}
          />
        </div>

        <p>Upload Resume</p>
        <p className={'text-xs text-charcoal'}>(2mb max/ Format: pdf,doc,docx,rtf)</p>
        <div className="flex space-x-4 items-center justify-start">
          {formData.resume && <div className='border-dashed border-grey300 border-1.5 rounded-lg'>
            <PDFIcon className='w-100 h-100 fill-royalBlue' />
          </div>}

          {editMode && <label
            htmlFor='newResume'
            className={'cursor-pointer flex flex-col rounded-lg items-center justify-center p-4 w-100 h-100 bg-white! border-dashed border-grey300 border-1.5'}
          >
            <input
              type='file'
              name='newResume'
              id="newResume"
              placeholder='Resume'
              className='hidden'
              onChange={ handleFileInputChange }
              disabled={disabled}
            />
            <UploadIcon className='h-16 w-16 fill-gray-600' />
            <p>Upload</p>
          </label>}
        </div>


        {editMode && <div className='w-full flex justify-between mt-16'>
          <button 
            onClick={handleCancel} 
            className='bg-white text-blue-500 border-blue-500 border-1.5 text-lg  rounded-md px-4 py-2'>Cancel</button>
          <button 
            className='bg-blue-500 text-white text-lg rounded-md px-4 py-2 flex justify-center items-center'
            onClick={handleSubmit}
          >
            <span>Save</span>
          </button>
        </div>}
      </div>
    </div>
  )
}

EditCareerProfileInfoForm.propTypes = {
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
    expertise: PropTypes.string,
    summary: PropTypes.string,
    workspace: PropTypes.string,
    experience: PropTypes.string,
    skills: PropTypes.string,
    linkedin: PropTypes.string,
    resume: PropTypes.string,
  }).isRequired,
  handleCandidateUpdate: PropTypes.func.isRequired,
  setEditMode: PropTypes.func.isRequired,
  iconStyles: PropTypes.string.isRequired,
  editMode: PropTypes.bool.isRequired,
}

function renderEditIcon(candidateData, setEditMode) {
  const handleClick = () => {
    setEditMode(true);
  }
  const isProfileOwner = candidateData.id === AuthService.getProfile().user_id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return (
    <button 
      className='flex space-x-2 text-xl leading-none py-4 justify-center items-center text-royalBlue border-1.5 rounded-lg px-4 pr-6 border-solid border-royalBlue'
      onClick={handleClick}>
      <FiEdit
        className='h-[3rem] w-[3rem] ml-4 stroke-royalBlue cursor-pointer'
      />
      <span>Edit</span>
    </button>
  )
}
