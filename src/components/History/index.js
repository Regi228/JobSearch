import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import HistoryItem from '../HistoryItem';

export default function History({ historyArr, id, headerStyles }) {
  return (
    <section className='mb-24'>
      <h4 className={headerStyles}>History</h4>
      {historyArr.map(historyObj => (
        <HistoryItem 
          key={historyObj.id} 
          historyObj={historyObj} />
      ))}
      <Link 
        to={`/candidates/history/${id}`}
        className='text-md text-blue font-bold'
      >
        {'View Full History >'}{/* Needs to be a string in brackets, otherwise > causes an error */}
      </Link>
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