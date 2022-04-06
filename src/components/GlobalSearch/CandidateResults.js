import PropTypes from 'prop-types';

export default function CandidateResults({ candidates }) {
  if (candidates.length === 0) {
    return null;
  }

  return (
    <>
      {candidates[0].firstName}
    </>
  )
}

CandidateResults.propTypes = {
  candidates: PropTypes.array,
}