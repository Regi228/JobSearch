import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

const mockJobsData = [
  {
    id: '1ea36da6-8819-4617-8c09-5df46f1reg78',
    title: 'Database Administrator',
    company: 'Hobby Lobby', // ! Not in schema yet
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/hobbylobby_2_mqj2jl.webp',
    salaryRange: '$80k-$90k',
    location_city: 'Tulsa',
    location_state: 'OK',
    onSite: false,
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: '2cb874e2-0510-405e-9491-183d2e0e26d7',
    title: 'Copywriter',
    company: 'OSU', // ! Not in schema yet
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/osu-logo_clipped_rev_1_3_kkpczy.webp',
    salaryRange: '$80k-$90k',
    location_city: 'Tulsa',
    location_state: 'OK',
    onSite: false,
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: 'aa5a95d0-9222-45a2-aec1-0a8772e97a92',
    title: 'Lead Instructor',
    company: 'Paycom', // ! Not in schema yet
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/paycom_3_luhlrq.webp',
    salaryRange: '$80k-$90k',
    location_city: 'Tulsa',
    location_state: 'OK',
    onSite: true,
    listingAge: '1 month',
    specialty: 'Sales & Biz Dev'
  },
];

export const CareerContext = createContext();

const CareerProvider = ({children}) => {
  const [careers, setCareers] = useState(mockJobsData);

  const handleCareersChange = (value) => {
    setCareers(value);
  }

  return (
    <CareerContext.Provider value={{ careers, handleCareersChange }}>
      {children}
    </CareerContext.Provider>
  )
}

CareerProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default CareerProvider;