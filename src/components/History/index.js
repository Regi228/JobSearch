import PropTypes from 'prop-types';
import HistoryItem from '../HistoryItem';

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