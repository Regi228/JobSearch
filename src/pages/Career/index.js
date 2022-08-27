import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getJobById } from '../../services/API';
import DesktopLayout from './DesktopLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import AuthService from '../../services/auth';
import urlDecode from '../../utils/urlDecode';
import { buildCareerAddress } from '../../utils/formatFunctions';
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

  const addressString = buildCareerAddress(careerData.city, careerData.state);
  const salaryString = careerData.salary ? careerData.salary : 'Not Listed';
  const data = {
    careerData,
    addressString,
    salaryString,
    role
  }

  return (<div className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
    <DetailsHeader type='career' />
    <BackButton />
    {
      isMobile ?
        <DesktopLayout data={data} /> :
        <DesktopLayout data={data} />
    }
  </div>)
}