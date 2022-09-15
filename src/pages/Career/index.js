import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getJobById } from '../../services/API';
import MobileLayout from './MobileLayout';
import DesktopLayout from './DesktopLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import AuthService from '../../services/auth';
import urlDecode from '../../utils/urlDecode';
import { buildCareerAddress, calculatePostingAge, buildSalaryString } from '../../utils/formatFunctions';
import BackButton from '../../components/BackButton';
import DetailsHeader from '../../components/DetailsHeader';
import useWindowDimensions from '../../hooks/windowDimensions';

export default function CareerPage() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const role = AuthService.getUserRole();
  /* STATE */
  const { id } = useParams();
  const [careerData, setCareerData] = useState({});

  useEffect(async () => {
    const career = await getJobById(id);
    // Decode url encoded properties on career
    career.title = urlDecode(career.title);
    career.description = urlDecode(career.description);

    setCareerData({ ...career });
  }, []);

  if ( !careerData.id ) { return <LoadingSpinner /> }

  const categoryString = careerData.category?.name.toUpperCase() || 'CATEGORY N/A';
  const addressString = buildCareerAddress(careerData.city, careerData.state);
  const salaryString = buildSalaryString(careerData.salary, careerData.salaryUnit);
  const postingAge = calculatePostingAge(careerData.createdAt);
  const data = {
    careerData,
    categoryString,
    addressString,
    salaryString,
    postingAge,
    role
  }

  return (
    <div className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DetailsHeader type='career' />
      <BackButton />
      {
        isMobile ?
          <MobileLayout data={data} /> :
          <DesktopLayout data={data} />
      }
    </div>
  )
}
