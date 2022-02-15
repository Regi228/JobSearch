import moneyIcon from '../../assets/images/money-icon.png';
import remoteIcon from '../../assets/images/wifi-icon.png';
import calendarIcon from '../../assets/images/calendar-icon.png';

export default function ResultCard( { job } ) {
  return (
    <article className='flex items-center justify-evenly w-80% h-62 shadow-resultCardShadow rounded-2xl px-14 py-12'>
      <img src={job.logo} alt={`${job.company} logo`} className='max-w-66 max-h-40' />
      <div id="listing-details" className="flex flex-col h-full justify-between items-between w-216">
        <h3 className='font-bold text-xl'>{job.title}</h3>
        <div id='middle-row' className='flex justify-between'>
          <p>{job.company}</p>
          <div className='flex'>
            <img src={moneyIcon} alt='money icon' className='max-w-10 max-h-10' />
            <p>{job.salaryRange}</p>
          </div>
          <div className='flex'>
            <img src={remoteIcon} alt='remote icon' className='max-w-10 max-h-10' />
            <p>{job.location}</p>
          </div>
          <div className='flex'>
            <img src={calendarIcon} alt='calendar icon' className='max-w-10 max-h-10' />
            <p>{job.listingAge}</p>
          </div>
        </div>
        <p>Career Specialty: <a href='#'>{job.specialty}</a></p>
      </div>
    </article>
  )
}
