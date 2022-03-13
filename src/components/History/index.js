import PropTypes from 'prop-types';

function HistoryItem({ historyObj }) {
  return (
    <div>
      {historyObj.message}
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