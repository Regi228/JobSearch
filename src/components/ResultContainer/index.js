import PropTypes from 'prop-types';
import ResultCard from '../ResultCard';
import ViewAllLink from '../ViewAllLink';
// TODO: Add "View Job" button if logged in
// import AuthService from '../../services/auth';

export default function ResultContainer({header, results, type, limit}) {
  const resultsHeaderStyles = 'font-bold w-full text-xl mb-8 ';
  const resultsContainerStyles = 'flex flex-col items-center justify-center w-full py-5 ';

  function renderHeader() {
    if ( !header ) {
      return null;
    }
    
    return <h5 className={resultsHeaderStyles}>{header}</h5>;
  }

  function renderFooter() {
    if ( !limit ) {
      return null;
    }
    
    let pluralizedType = '';
    if ( type === 'candidate' ) {
      pluralizedType = 'candidates';
    } else if ( type === 'job' ) {
      pluralizedType = 'careers';
    } else if ( type === 'company' ) {
      pluralizedType = 'companies';
    }
    const capitalizedType = pluralizedType.charAt(0).toUpperCase() + pluralizedType.slice(1);

    return <ViewAllLink
      href={`/${pluralizedType}`}
      text={`View All ${capitalizedType}`}
    />;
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
      { renderFooter() }
    </div>
  )
}

ResultContainer.propTypes = {
  header: PropTypes.string,
  results: PropTypes.arrayOf(PropTypes.object).isRequired,
  type: PropTypes.string.isRequired,
  limit: PropTypes.number
}