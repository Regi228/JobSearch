import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import CareerCard from '../../features/ResultCard/CareerCard';

// TODO: This component should ideally only need to take in a company ID and a career ID (to ensure we don't get back the career we're already listing)
export default function OtherCareers({ careerData }) {
  const [otherCareerData, setOtherCareerData] = useState([]);

  useEffect(() => {
    setOtherCareerData([ careerData, careerData, careerData, careerData ]);
  } , []);

  const companyName = careerData.clientCorporation || '{companyName}';

  return (<>
    <h4 className='text-h4 font-spaceGrotesk text-charcoal font-semibold mb-xxl-2'>Other Careers open at {companyName}</h4>
    {
      otherCareerData.map((career, index) => {
        return <CareerCard
          key={index}
          data={career}
        />
      })
    }
  </>)
}

OtherCareers.propTypes = {
  careerData: PropTypes.object.isRequired,
}
