import PropTypes from 'prop-types';
import ResultCard from '../ResultCard';
// TODO: Add "View Job" button if logged in
// import AuthService from '../../services/auth';

export default function ResultContainer({header, results, type}) {
  const resultsHeaderStyles = 'font-bold w-full text-xl mb-8 ';
  const resultsContainerStyles = 'flex flex-col items-center justify-center w-full py-5 ';

  function renderHeader() {
    if ( !header ) {
      return null;
    }
    
    return <h5 className={resultsHeaderStyles}>{header}</h5>;
  }

  return (
    <div>
      { renderHeader() }
      <div
        className={resultsContainerStyles}>
        {results.map(result => 
          <ResultCard
            key={result.id}
            type={type}
            data={result} 
          />
        )}
      </div>
    </div>
  )
}

ResultContainer.propTypes = {
  header: PropTypes.string,
  results: PropTypes.arrayOf(PropTypes.shape({
    logo: PropTypes.string,
    company: PropTypes.string,
    location: PropTypes.string,
    title: PropTypes.string,
  })).isRequired,
  type: PropTypes.string.isRequired,
}