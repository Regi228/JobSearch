import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
// import CareerCard from '../../features/ResultCard/CareerCard';
import CompanyCard from '../../features/ResultCard/CompanyCard';

// TODO: This component should ideally only need to take in a company ID and a career ID (to ensure we don't get back the career we're already listing)
export default function OtherCareers({ companyData }) {
  const [otherCareerData, setOtherCareerData] = useState([]);

  useEffect(() => {
    setOtherCareerData([ companyData, companyData, companyData, companyData ]);
  } , []);

  const companyName = companyData.name || '{companyName}';

  return (
    <div className='mt-24'>
      <h4 className='text-h4 font-spaceGrotesk text-charcoal font-semibold mb-xxl-2'>Other Careers open at {companyName}</h4>
      {
        otherCareerData.map((career, index) => {
          console.log(career);
          return <CompanyCard
            key={index}
            data={career}
          />
        })
      }
    </div>
  )
}

OtherCareers.propTypes = {
  companyData: PropTypes.object.isRequired,
}
