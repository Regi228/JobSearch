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

export default function EditHeaderForm({ candidateData, handleCandidateUpdate, setEditMode, iconStyles }) {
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
  
  const avatarUrl = appendPathToBaseUrl(formData.avatar);
  const inputStyles = 'border-lightGrey border-solid border-2 rounded-2xl pl-4 ';
  return (
    <div className="flex flex-col w-full">
      <div className='flex flex-col mr-12'>
        {/* Avatar */}
        <img
          className='w-100 h-100'
          src={avatarUrl}
          alt='Candidate Avatar' 
          title={`${formData.firstname} ${formData.lastname}`}  
        />
        <div className='mt-4'>
          <input 
            className={inputStyles + 'w-100 py-2'}
            type='file'
            name='avatar'
            onChange={handleInputChange}
          />
        </div>
      </div>
      <div className='grow font-bold'>
        <label htmlFor='summary'>
          <p>My Summary</p>
          <textarea
            className={inputStyles + 'w-full h-100 py-2 bg-gray-100'}
            name='summary'
            value={formData.summary}
            onChange={handleInputChange}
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
        />
        
        <div className='pt-16'>
          <FormInput
            type='text'
            name='linkedin'
            value={formData.linkedin}
            onChange={handleChange}
            label='LinkedIn Profile link with https:// prefix'
          />
        </div>

        <p>Upload Resume</p>
        <p className={'text-xs text-charcoal'}>(2mb max/ Format: pdf,doc,docx,rtf)</p>
        <div className="flex space-x-4 items-center justify-start">
          {formData.resume && <div className='border-dashed border-grey300 border-1.5 rounded-lg'>
            <PDFIcon className='w-100 h-100 fill-royalBlue' />
          </div>}

          <label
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
            />
            <UploadIcon className='h-16 w-16 fill-gray-600' />
            <p>Upload</p>
          </label>
        </div>
          

        {/* <label
          htmlFor='city'
        >
          <p>Open to Relocation?</p>
          <Dropdown
            name='willRelocate'
            choices={['Yes', 'No']}
            currentChosen={formData.willRelocate}
            handleChange={ handleInputChange }
            inputStyles={ inputStyles }
          />
        </label> */}

      
        {/* <div className='mb-6'>
          <label 
            className='text-h6 text-royalBlue w-full'
            htmlFor='firstname'>
          First Name
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='firstname'
            name='firstname'
            value={formData.firstname}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        <div className='mb-6'>
          <label 
            className='text-h6 text-royalBlue w-full'
            htmlFor='lastname'>
          Last Name
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='lastname'
            name='lastname'
            value={formData.lastname}
            className={inputStyles + 'text-h6 w-full'} />
        </div> */}
        {/* Occupation */}
        {/* <div className='mb-6'>
          <label 
            className='text-h6 text-royalBlue w-full'
            htmlFor='occupation'>
          Occupation
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='occupation' 
            name='occupation' 
            value={formData.occupation}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        <div className='mb-6'>
          <label 
            className='text-h6 text-royalBlue w-full'
            htmlFor='companyName'>
          Company
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='companyName' 
            name='companyName' 
            value={formData.companyName}
            className={inputStyles + 'text-h6 w-full'} />
        </div>
        <div className='mb-10'>
          <div className='flex items-center'>
            <MdLocationOn
              className={iconStyles + 'fill-royalBlue'} />
            <h2 className='text-h6 text-royalBlue'>Location</h2>
          </div>
          <div className='flex flex-col'>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-royalBlue w-full'
                htmlFor='address1'>
              Address 1:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address1'
                name='address1'
                value={formData.address1}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-royalBlue w-full'
                htmlFor='address2'>
              Address 2:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='address2'
                name='address2'
                value={formData.address2}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-royalBlue w-full'
                htmlFor='city'>
              City:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='city'
                name='city'
                value={formData.city}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-royalBlue w-full'
                htmlFor='state'>
              State:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='state'
                name='state'
                value={formData.state}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
            <div className='flex justify-between mb-4'>
              <label 
                className='text-h6 text-royalBlue w-full'
                htmlFor='zip'>
              Zip:
              </label>
              <input 
                type='text'
                onChange={handleInputChange}
                id='zip'
                name='zip'
                value={formData.zip}
                className={inputStyles + 'ml-10 text-h6'} />
            </div>
          </div>
        </div>
        <div className='flex items-center justify-between mb-4'>
          <label
            className='text-h6 text-royalBlue flex items-center'
            htmlFor='phone'
          >
            <FaPhoneAlt
              className={iconStyles + 'fill-royalBlue'} />
              Phone:
          </label>
          <input 
            type='text'
            onChange={handleInputChange}
            id='phone'
            name='phone'
            value={formData.phone}
            className={inputStyles + 'ml-10 text-h6'} />
        </div>
        <div className='flex justify-evenly mt-8'>
          <MdCancel 
            className='w-24 h-24 cursor-pointer fill-rose-500'
            onClick={handleCancel} />
          <MdCheckCircle 
            className='w-24 h-24 cursor-pointer fill-emerald-500'
            onClick={handleSubmit} />
        </div>
      </div> */}

        <div className='w-full flex justify-between mt-16'>
          <button 
            onClick={handleCancel} 
            className='bg-white text-blue-500 border-blue-500 border-1.5 text-lg  rounded-md px-4 py-2'>Cancel</button>
          <button 
            className='bg-blue-500 text-white text-lg rounded-md px-4 py-2 flex justify-center items-center'
            onClick={handleSubmit}
          >
            <span>Save</span>
          </button>
        </div>
      </div>
    </div>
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
}