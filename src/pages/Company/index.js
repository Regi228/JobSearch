import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CompanyContext } from '../../services/CompanyContext'

const mockExtendedCompanyData = {};

export default function Company() {
  const { id } = useParams();
  const { companies } = useContext(CompanyContext);
  const [companyData, setCompanyData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const candidate = companies.find(company => company.id === id); // TODO: API: Remove mock data
    setCompanyData({ ...candidate, ...mockExtendedCompanyData });
    setLoading(false);
  }, []);

  if (loading) { return <div>Loading...</div> } // TODO: Loading spinner
  return (
    <>
      <h1>{JSON.stringify(companyData)}</h1>
    </>
  )
}