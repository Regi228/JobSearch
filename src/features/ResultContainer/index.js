import PropTypes from 'prop-types';
// import ResultCard from '../../features/ResultCard';
import CandidateCard from '../ResultCard/CandidateCard';
import CareerCard from '../ResultCard/CareerCard';
import CompanyCard from '../ResultCard/CompanyCard';
import ViewAllLink from '../../components/ViewAllLink';
import { pluralizedTypes } from '../../utils/constants';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function ResultContainer({results, loading, type, limit, header, active}) {
  const resultsHeaderStyles = 'font-bold w-full text-xl mb-8 ';
  const resultsContainerStyles = 'flex flex-col items-center justify-center w-full max-w-400 py-5 ';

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

    let pluralizedType = pluralizedTypes[type];
    const capitalizedType = pluralizedType.charAt(0).toUpperCase() + pluralizedType.slice(1);

    return <ViewAllLink
      href={`/${pluralizedType}`}
      text={`View All ${capitalizedType}`}
    />;
  }

  return (
    <div className='w-full'>
      { renderHeader() }
      <div
        className={resultsContainerStyles}>
        { renderResults(results, loading, type, active) }
      </div>
      { renderFooter() }
    </div>
  )
}

ResultContainer.defaultProps = {
  results: []
}

ResultContainer.propTypes = {
  results: PropTypes.arrayOf(PropTypes.object),
  loading: PropTypes.bool.isRequired,
  type: PropTypes.string.isRequired,
  limit: PropTypes.number,
  active: PropTypes.bool,
  header: PropTypes.string
}

function renderResults(results, loading, type, active) {
  if ( loading ) {
    return <div className='h-200'>
      <LoadingSpinner />
    </div>;
  }

  if ( !results || !results.length ) {
    return <p className='text-center text-lightGrey'>No results found</p>;
  }

  switch (type) {
    case 'candidates':
      return results.map((result, index) =>
        <CandidateCard
          key={result.id}
          type={type}
          data={result}
          index={index}
        />
      )
    case 'companies':
      return results.map((result, index) =>
        <CompanyCard
          key={result.id}
          type={type}
          data={result}
          index={index}
        />
      )
    case 'jobs':
    default:
      return results.map((result, index) =>
        <CareerCard
          key={result.id}
          type={type}
          data={result}
          index={index}
          active={active}
        />
      )
  }
}
