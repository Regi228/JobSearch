import PropTypes from 'prop-types';

function HistoryItem({ historyObj }) {
  const formatDate = (date) => {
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
  return (
    <div>
      <p className='text-md text-blue font-bold'>{formatDate(historyObj.createdAt)}</p>
      <p className='text-xl'>{historyObj.message}</p>
    </div>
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

export default function History({  historyArr }) {
  return (
    <section>
      {historyArr.map(historyObj => (
        <HistoryItem 
          key={historyObj.id} 
          historyObj={historyObj} />
      ))}
    </section>
  )
}

History.propTypes = {
  historyArr: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,
}