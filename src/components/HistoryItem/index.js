import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function formatDate(date) {
  const dateObj = new Date(date);

  // Compare dates to check if they are the same day
  const today = new Date();
  // if year and month are the same, check if today or yesterday
  let isToday = false;
  let isYesterday = false;
  if ( dateObj.getFullYear() === today.getFullYear() && dateObj.getMonth() === today.getMonth() ) {
    if ( dateObj.getDate() === today.getDate() ) {
      isToday = true;
    } else if ( dateObj.getDate() === today.getDate() - 1 ) {
      isYesterday = true;
    }
  }
  
  // Format date
  const time = dateObj.toLocaleTimeString();
  const timeWithoutSeconds = time.replace(/(.*)\D\d+/, '$1')
  if ( isToday ) {
    return `Today at ${timeWithoutSeconds}`;
  } else if ( isYesterday ) {
    return `Yesterday, ${timeWithoutSeconds}`;
  } else {
    const month = dateObj.toLocaleString('default', { month: 'long' });
    const day = dateObj.getDate();

    const concatenateOrdinal = function(d) {
      if (d > 3 && d < 21) return d + 'th';
      switch (d % 10) {
        case 1:  return d + 'st';
        case 2:  return d + 'nd';
        case 3:  return d + 'rd';
        default: return d + 'th';
      }
    }

    return `${month} ${concatenateOrdinal(day)}, ${timeWithoutSeconds}`;
  }
}

function renderMessage(historyObj) {
  if ( historyObj.message.includes('{careerName}') ) {
    const messageSplit = historyObj.message.split('{careerName}');
    return (
      <p className='text-xl'>
        {messageSplit[0]}
        <Link 
          to={`/careers/${historyObj.careerId}`}
          className='text-blue font-bold underline'
        >
          {historyObj.careerName}
        </Link>
        {messageSplit[1]}
      </p>
    )
  } else {
    return <p className='text-xl'>{ historyObj.message }</p>;
  }
}

export default function HistoryItem({ historyObj }) {
  return (
    <article className='mb-10'>
      <p className='text-md text-blue font-bold'>{ formatDate(historyObj.createdAt) }</p>
      { renderMessage(historyObj) }
    </article>
  )
}

HistoryItem.propTypes = {
  historyObj: PropTypes.shape({
    id: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    careerId: PropTypes.string,
    careerName: PropTypes.string
  })
}