import PropTypes from 'prop-types';
import HistoryItem from '../HistoryItem';
import ViewAllLink from '../ViewAllLink';

export default function History({ historyArr, id, headerStyles }) {
  return (
    <section className='mb-24'>
      <h4 className={headerStyles}>History</h4>
      {historyArr.map(historyObj => (
        <HistoryItem 
          key={historyObj.id} 
          historyObj={historyObj} />
      ))}
      <ViewAllLink 
        href={`/candidates/history/${id}`} 
        text='View Full History' />
    </section>
  )
}

History.propTypes = {
  historyArr: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,
  id: PropTypes.string.isRequired,
  headerStyles: PropTypes.string.isRequired
}