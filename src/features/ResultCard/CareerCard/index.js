import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdOutlineLaptopMac as LaptopIcon } from 'react-icons/md';
import candidateFavoriteIcon from '../../../assets/icons/Favorite-small.svg';
import applicationsIcon from '../../../assets/icons/applications.svg';
import postingAgeIcon from '../../../assets/icons/calendar.svg';
import clockIcon from '../../../assets/icons/clock.svg';
import salaryIcon from '../../../assets/icons/salary.svg';
import { buildSalaryString, calculatePostingAge } from '../../../utils/formatFunctions';
import useWindowDimensions from '../../../hooks/windowDimensions';

export default function CareerCard({ data }) {
  const categoryString = data.category?.name.toUpperCase() || 'CATEGORY N/A';
  const salaryString = buildSalaryString(data.salary, data.salaryUnit)
  const postingAge = calculatePostingAge(data.createdAt);

  const { width } = useWindowDimensions();

  const dataObj = {
    data,
    categoryString,
    salaryString,
    postingAge
  };

  return (
    <div 
      className='relative w-full'
      key={data.id}
    >
      {
        width > 768 ?
          <DesktopCard dataObj={dataObj} />
          :
          <MobileCard dataObj={dataObj} />
      }
      <FavoriteButton
        type={'company'}
        data={data} />
    </div>
  )
}

CareerCard.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    company_logo: PropTypes.string,
    title: PropTypes.string,
    employmentType: PropTypes.string,
    onSite: PropTypes.string,
    salary: PropTypes.number,
    salaryUnit: PropTypes.string,
    createdAt: PropTypes.string,
    category: PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string
    })
  }).isRequired,
  index: PropTypes.number,
}

function DesktopCard({ dataObj }) {
  const { data, categoryString, salaryString, postingAge } = dataObj;
  return (
    <Link 
      to={`${ROUTES.careers}/${data.id}`}
      className='w-full flex mb-10 px-16 pt-16 pb-14 cursor-pointer bg-white border border-disabledGrey border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
      tabIndex='0'
    >
      {/* Card Image */}
      <div className='flex flex-col'>
        <div className='h-48 w-48 p-4 mr-18 flex justify-center items-center border border-solid border-smokeGray'>
          { renderCardImage(data) }
        </div>
        <span className='mt-2'>CompanyName</span>
      </div>
      <div className='grow'>
        {/* Title */}
        <h6 className='text-xl font-spaceGrotesk font-semibold text-charcoal leading-none'>{data.title}</h6>
        {/* Expertise */}
        <p className='text-md text-royalBlue font-spaceGrotesk font-semibold mt-6'>{categoryString}</p>
        {/* First row icons */}
        <div className='w-full flex items-center mt-10'>
          {/* Candidate Favorites */}
          <div className='w-1/3 flex items-center pr-4'>
            <img 
              src={candidateFavoriteIcon}
              className='h-11 mr-5' />
            <p className='text-textBlack'>{`${'XX'} Candidate Favs`}</p>
          </div>
          {/* Number of Applications */}
          <div className='w-1/3 flex items-center pr-4'>
            <img 
              src={applicationsIcon}
              className='h-11 mr-5' />
            <p className='text-textBlack'>{`${'XX'} Applications`}</p>
          </div>
          {/* Posting age */}
          <div className='w-1/3 flex items-center pr-4'>
            <img 
              src={postingAgeIcon}
              className='h-11 mr-5' />
            <p className='text-textBlack'>{postingAge}</p>
          </div>
        </div>
        {/* Second row icons */}
        <div className='w-full flex items-center mt-10'>
          {/* Remote/Onsite/Hybrid */}
          <div className='w-1/3 flex items-center pr-4'>
            <LaptopIcon
              className='fill-midGrey h-11 w-8 mr-5' />
            <p className='text-textBlack'>{data.onSite}</p>
          </div>
          {/* Employment Type */}
          <div className='w-1/3 flex items-center pr-4'>
            <img 
              src={clockIcon}
              className='h-11 mr-5' />
            <p className='text-textBlack'>{data.employmentType}</p>
          </div>
          {/* Salary */}
          <div className='w-1/3 flex items-center pr-4'>
            <img 
              src={salaryIcon}
              className='h-11 mr-5' />
            <p className='text-textBlack'>{salaryString}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

DesktopCard.propTypes = {
  dataObj: PropTypes.shape({
    data: PropTypes.shape({
      id: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      company_logo: PropTypes.string,
      title: PropTypes.string,
      employmentType: PropTypes.string,
      onSite: PropTypes.string,
      salary: PropTypes.number,
      salaryUnit: PropTypes.string,
      createdAt: PropTypes.string,
      category: PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string
      })
    }).isRequired,
    categoryString: PropTypes.string,
    salaryString: PropTypes.string,
    postingAge: PropTypes.string,
  }).isRequired,
}

function MobileCard({ dataObj }) {
  const { data, salaryString, postingAge } = dataObj;
  return (
    <Link 
      to={`${ROUTES.careers}/${data.id}`}
      className='w-full flex mb-10 pl-8 pt-9 pr-4 pb-8 cursor-pointer bg-white border border-disabledGrey border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
      tabIndex='0'
    >
      {/* Card Image */}
      <div className='flex flex-col'>
        <div className='h-36 w-36 p-4 mr-5 flex justify-center items-center border border-solid border-smokeGray'>
          { renderCardImage(data) }
        </div>
      </div>
      <div className='grow'>
        {/* Title */}
        <h6 className='text-md font-spaceGrotesk font-semibold text-charcoal leading-none mt-2'>{data.title}</h6>
        <p className='mt-2'>CompanyName</p>
        {/* First row icons */}
        <div className='w-full flex items-center mt-5'>
          {/* Posting age */}
          <div className='w-1/2 flex items-center pr-4'>
            <img 
              src={postingAgeIcon}
              className='h-8 mr-5' />
            <p className='text-textBlack'>{postingAge}</p>
          </div>
          {/* Remote/Onsite/Hybrid */}
          <div className='w-1/2 flex items-center pr-4'>
            <LaptopIcon
              className='fill-midGrey h-8 w-8 mr-5' />
            <p className='text-textBlack'>{data.onSite}</p>
          </div>
        </div>
        {/* Second row icons */}
        <div className='w-full flex items-center mt-5'>
          {/* Employment Type */}
          <div className='w-1/2 flex items-center pr-4'>
            <img 
              src={clockIcon}
              className='h-8 mr-5' />
            <p className='text-textBlack'>{data.employmentType}</p>
          </div>
          {/* Salary */}
          <div className='w-1/2 flex items-center pr-4'>
            <img 
              src={salaryIcon}
              className='h-8 mr-5' />
            <p className='text-textBlack'>{salaryString}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

MobileCard.propTypes = {
  dataObj: PropTypes.shape({
    data: PropTypes.shape({
      id: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      company_logo: PropTypes.string,
      title: PropTypes.string,
      employmentType: PropTypes.string,
      onSite: PropTypes.string,
      salary: PropTypes.number,
      salaryUnit: PropTypes.string,
      createdAt: PropTypes.string,
      category: PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string
      })
    }).isRequired,
    salaryString: PropTypes.string,
    postingAge: PropTypes.string,
  }).isRequired,
}

function renderCardImage(data) {
  if ( !data.company_logo ) {
    return <CareerIcon className='h-28 w-32 fill-royalBlue' />
  } else {
    return <img
      className=''
      src={data.company_logo}
    />
  }
}