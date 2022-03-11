import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

const mockJobsData = [
  {
    id: '1ea36da6-8819-4617-8c09-5df46f1reg78',
    title: 'Database Administrator',
    company: 'Kum N Go',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/kumgo_2_eqbzbl.webp',
    salaryRange: '$80k-$90k',
    location: 'Remote',
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: '2cb874e2-0510-405e-9491-183d2e0e26d7',
    title: 'Copywriter',
    company: 'GitWit',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/gitwit_2_vwj7ap.webp',
    salaryRange: '$80k-$90k',
    location: 'Tulsa, OK',
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: 'aa5a95d0-9222-45a2-aec1-0a8772e97a92',
    title: 'Lead Instructor',
    company: 'Holberton',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/holberton_clipped_rev_1_2_oefmoi.webp',
    salaryRange: '$80k-$90k',
    location: 'Remote',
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