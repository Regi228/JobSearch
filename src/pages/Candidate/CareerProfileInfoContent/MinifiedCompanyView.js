import PropTypes from 'prop-types';
import { AiFillFilePdf as PDFIcon } from 'react-icons/ai';

export default function MinifiedCompanyView({ candidateData }) {
  return (
    <div>
      <p className='text-lg text-black70% font-spaceGrotesk mb-2'>Summary</p>
      <p>{ candidateData.summary || 'None listed' }</p>
      <p className='text-lg text-black70% font-spaceGrotesk mt-6 mb-2'>Resume</p>
      {candidateData.resume ? <div className='border-dashed border-grey300 border-1.5 rounded-lg'>
        <PDFIcon className='w-100 h-100 fill-royalBlue' />
      </div>
        : <p>None provided</p>}
    </div>
  )
}

MinifiedCompanyView.propTypes = {
  candidateData: PropTypes.object.isRequired
}