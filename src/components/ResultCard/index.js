import moneyIcon from '../../assets/images/money-icon.png';
import remoteIcon from '../../assets/images/wifi-icon.png';
import calendarIcon from '../../assets/images/calendar-icon.png';
import useWindowDimensions from '../../hooks/windowDimensions';

function DesktopCard({ job }) {
  return (
    <article className='flex font-roboto items-center w-full h-62 shadow-resultCardShadow rounded-2xl py-12 mb-16'>
      <div className='w-30% flex justify-center'>
        <img src={job.logo} alt={`${job.company} logo`} className='max-w-85% max-h-40' />
      </div>
      <div id="listing-details" className="flex flex-col h-full justify-between items-between w-70%">
        <h3 className='font-bold text-xl'>{job.title}</h3>
        <div id='middle-row' className='flex justify-between'>
          <p className='w-1/4 hidden md:block'>{job.company}</p>
          <div className='w-1/4 flex'>
            <img src={moneyIcon} alt='money icon' className='max-w-10 max-h-10' />
            <p>{job.salaryRange}</p>
          </div>
          <div className='w-1/4 flex'>
            <img src={remoteIcon} alt='remote icon' className='max-w-10 max-h-10 mr-2' />
            <p>{job.location}</p>
          </div>
          <div className='w-1/4 flex'>
            <img src={calendarIcon} alt='calendar icon' className='max-w-10 max-h-10 mr-2' />
            <p>{job.listingAge}</p>
          </div>
        </div>
        <p>Career Specialty: <a href='#' className='text-cyan'>{job.specialty}</a></p>
      </div>
    </article>
  )
}

function MobileCard({ job }) {
  return (
    <article className='flex items-center w-full h-44 shadow-resultCardShadow rounded-2xl py-8 px-6 mb-16'>
      <div className='w-25% h-full flex justify-center mr-6'>
        <img src={job.logo} alt={`${job.company} logo`} className='object-contain' />
      </div>
      <div className='font-bold'>
        <h4 className='text-md text-black70%'>{job.company}, {job.location}</h4>
        <h3 className='text-lg'>{job.title}</h3>
        <h4 className='text-md text-black70%'>{job.salaryRange}<span className='mx-5'>|</span>{job.listingAge}</h4>
      </div>
    </article>
  )
}

export default function ResultCard( { job } ) {
  const { width } = useWindowDimensions();

  return width < 640 ? <MobileCard job={job} /> : <DesktopCard job={job} />
}
