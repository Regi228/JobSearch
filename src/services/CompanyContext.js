import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

const mockCompaniesData = [
  {
    id: '3b7bf6bc-16de-4014-92d6-d1cbee1bc4d5',
    title: 'Kum N Go',
    company: 'Kum N Go',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/kumgo_2_eqbzbl.webp',
    address_city: 'Tulsa',
    address_state: 'OK',
    jobs_count: 12,
    linkedin_url: 'https://www.linkedin.com/company/kum-&-go/',
    specialty: 'Technology'
  },
  {
    id: '05dbac7b-bf38-47ce-a8e1-d13ceebd8ee8',
    title: 'Hobby Lobby',
    company: 'Hobby Lobby',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/hobbylobby_2_mqj2jl.webp',
    address_city: 'Tulsa',
    address_state: 'OK',
    jobs_count: 12,
    linkedin_url: 'https://www.linkedin.com/company/hobby-lobby/',
    specialty: 'Technology'
  },
  {
    id: 'd4c0d062-37cd-4691-b223-e09e75a638f9',
    title: 'OSU',
    company: 'OSU',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/osu-logo_clipped_rev_1_3_kkpczy.webp',
    address_city: 'Tulsa',
    address_state: 'OK',
    jobs_count: 12,
    linkedin_url: 'https://www.linkedin.com/school/oklahoma-state-university/',
    specialty: 'Technology'
  },
  {
    id: 'a5fa075b-90c3-4dad-97ef-87d6c2cc0922',
    title: 'GitWit',
    company: 'GitWit',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/gitwit_2_vwj7ap.webp',
    address_city: 'Tulsa',
    address_state: 'OK',
    jobs_count: 10,
    linkedin_url: 'https://www.linkedin.com/company/gitwit/',
    specialty: 'Technology'
  },
  {
    id: '36534b9b-c225-4a59-9286-8d4203d582db',
    title: 'Holberton',
    company: 'Holberton',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/holberton_clipped_rev_1_2_oefmoi.webp',
    address_city: 'Tulsa',
    address_state: 'OK',
    jobs_count: 8,
    linkedin_url: 'https://www.linkedin.com/company/holberton-school-tulsa/',
    specialty: 'Technology'
  },
  {
    id: 'b0eda365-79b5-4e2b-8674-642f09f56eb2',
    title: 'Paycom',
    company: 'Paycom',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/paycom_3_luhlrq.webp',
    address_city: 'Tulsa',
    address_state: 'OK',
    jobs_count: 8,
    linkedin_url: 'https://www.linkedin.com/company/paycom/',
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