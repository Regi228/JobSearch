import PropTypes from 'prop-types';
import { uploadResume } from '../../../services/API';

export default function EditResumeForm({ handleChange }) {
  async function handleFileSubmit(e) {
    const file = e.target.files[0];
    const newResumePath = await uploadResume(file);
    console.log(newResumePath);
    const fakeEvent = { // Handle change expects event but file inputs have no value property, faking it instead
      target: {
        name: e.target.name,
        value: newResumePath,
      },
    };
    handleChange( fakeEvent );
  }
  
  return (
    <div className='flex flex-col'>
      <label
        className='text-h5 font-bold text-blue'
        htmlFor='resume'
      >
        Upload New Resume:
      </label>
      <input
        type='file'
        className='w-100 xs:w-120 sm:w-140 border-lightGray border-2 border-solid rounded-2xl p-4 xs:text-lg h-24'
        name='resume'
        id='resume'
        onChange={handleFileSubmit}
      />
    </div>
  )
}

EditResumeForm.propTypes = {
  handleChange: PropTypes.func.isRequired,
}