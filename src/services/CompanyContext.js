import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

const mockCompaniesData = [
  {
    id: '3b7bf6bc-16de-4014-92d6-d1cbee1bc4d5',
    title: 'Kum N Go',
    company: 'Kum N Go',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/kumgo_2_eqbzbl.webp',
    location: 'Tulsa, OK',
    jobs_count: 12,
    linkedin_url: 'https://www.linkedin.com/company/kum-&-go/',
    specialty: 'Technology'
  },
  {
    id: 'a5fa075b-90c3-4dad-97ef-87d6c2cc0922',
    title: 'GitWit',
    company: 'GitWit',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/gitwit_2_vwj7ap.webp',
    location: 'Tulsa, OK',
    jobs_count: 10,
    linkedin_url: 'https://www.linkedin.com/company/gitwit/',
    specialty: 'Technology'
  },
  {
    id: '36534b9b-c225-4a59-9286-8d4203d582db',
    title: 'Holberton',
    company: 'Holberton',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/holberton_clipped_rev_1_2_oefmoi.webp',
    location: 'Tulsa, OK',
    jobs_count: 8,
    linkedin_url: 'https://www.linkedin.com/company/holberton-school-tulsa/',
    specialty: 'Technology'
  },
];

export const CompanyContext = createContext();

const CompanyProvider = ({children}) => {
  const [companies, setCompanies] = useState(mockCompaniesData);

  const handleCompaniesChange = (value) => {
    setCompanies(value);
  }

  return (
    <CompanyContext.Provider value={{ companies, handleCompaniesChange }}>
      {children}
    </CompanyContext.Provider>
  )
}

CompanyProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default CompanyProvider;